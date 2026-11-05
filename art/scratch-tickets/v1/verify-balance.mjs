// Design arithmetic and a seeded stress experiment; not an engine or secure RNG.
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const dir = new URL('./', import.meta.url);
const catalog = JSON.parse(readFileSync(new URL('ticket-catalog.json', dir), 'utf8'));
const totalWeight = catalog.outcome_weight_total;
const seeds = [19890117, 20261102, 27011995];
const repetitions = 20000;
const horizon = 20;
const cents = value => {
  assert.match(value, /^(0|[1-9][0-9]*)$/);
  return Number(value);
};
function rng(seed) {
  let x = seed >>> 0;
  return () => {
    x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
    return (x >>> 0) / 4294967296;
  };
}
function evaluate(t, example) {
  if (t.mechanic === 'two_matching_pairs') {
    assert.equal(example.rows.length, 2);
    return example.rows.reduce((sum, row) => {
      assert.equal(row.symbols.length, 2);
      assert(row.symbols.every(s => t.symbol_set.includes(s)));
      assert(t.row_prizes_cents.includes(row.prize_cents));
      return sum + (row.symbols[0] === row.symbols[1] ? cents(row.prize_cents) : 0);
    }, 0);
  }
  if (t.mechanic === 'count_gold_teeth') {
    assert.equal(example.teeth.length, 8);
    assert(example.teeth.every(x => x === 'GOLD' || x === 'GAP'));
    return cents(t.payout_by_gold_count_cents[example.teeth.filter(x => x === 'GOLD').length]);
  }
  if (t.mechanic === 'match_target_number') {
    assert.equal(example.numbers.length, 6);
    assert.equal(new Set(example.numbers).size, 6);
    assert([...example.numbers, example.target].every(n => n >= 1 && n <= 30 && Number.isInteger(n)));
    assert.equal(example.prizes_cents.length, 6);
    assert(example.prizes_cents.every(p => t.cell_prizes_cents.includes(p)));
    const index = example.numbers.indexOf(example.target);
    return index === -1 ? 0 : cents(example.prizes_cents[index]);
  }
  assert.equal(example.leaves_cents.length, 4);
  assert(t.multipliers.includes(example.multiplier));
  assert(example.leaves_cents.every(p => t.leaf_amounts_cents.includes(p)));
  return example.leaves_cents.reduce((sum, p) => sum + cents(p), 0) * example.multiplier;
}
function feasibleTemplateCounts(t) {
  const targets = new Map(t.outcomes.map(o => [cents(o.payout_cents), 0]));
  if (t.mechanic === 'two_matching_pairs') {
    const possible = [0, ...t.row_prizes_cents.map(cents)];
    for (const a of possible) for (const b of possible) {
      if (targets.has(a + b)) targets.set(a + b, targets.get(a + b) + 1);
    }
  } else if (t.mechanic === 'count_gold_teeth') {
    t.payout_by_gold_count_cents.map(cents).forEach(p => targets.set(p, targets.get(p) + 1));
  } else if (t.mechanic === 'match_target_number') {
    for (const p of targets.keys()) targets.set(p, p === 0 || t.cell_prizes_cents.includes(String(p)) ? 1 : 0);
  } else {
    const values = t.leaf_amounts_cents.map(cents);
    for (let a = 0; a < values.length; a++)
      for (let b = a; b < values.length; b++)
        for (let c = b; c < values.length; c++)
          for (let d = c; d < values.length; d++)
            for (const m of t.multipliers) {
              const p = (values[a] + values[b] + values[c] + values[d]) * m;
              if (targets.has(p)) targets.set(p, targets.get(p) + 1);
            }
  }
  assert([...targets.values()].every(n => n > 0), `${t.id}: unreachable payout`);
  return Object.fromEntries(targets);
}
function experiment(t, rebateBps, seed) {
  const rand = rng(seed);
  const price = cents(t.price_cents);
  const rebate = price * rebateBps / 10000;
  assert(Number.isInteger(rebate));
  const finals = [];
  let unableToFinish = 0, unableToBuyNext = 0, completedTotal = 0;
  for (let trial = 0; trial < repetitions; trial++) {
    let bankroll = price * 5, played = 0;
    while (played < horizon && bankroll >= price) {
      const sample = Math.floor(rand() * totalWeight);
      let cumulative = 0, payout;
      for (const o of t.outcomes) {
        cumulative += o.weight;
        if (sample < cumulative) { payout = cents(o.payout_cents); break; }
      }
      assert(payout !== undefined);
      bankroll += payout + rebate - price;
      played++;
    }
    if (played < horizon) unableToFinish++;
    if (bankroll < price) unableToBuyNext++;
    completedTotal += played;
    finals.push(bankroll);
  }
  finals.sort((a, b) => a - b);
  const q = p => finals[Math.floor((finals.length - 1) * p)] / 100;
  return {
    rebate_basis_points: rebateBps, seed, trials: repetitions,
    starting_cash_dollars: price * 5 / 100,
    target_ticket_count: horizon,
    percent_unable_to_complete_target: unableToFinish / repetitions * 100,
    percent_unable_to_buy_another_at_stop: unableToBuyNext / repetitions * 100,
    mean_tickets_completed: completedTotal / repetitions,
    ending_cash_dollars: {p10: q(0.10), median: q(0.5), p90: q(0.9)}
  };
}
const report = {
  kind: 'design-validation-and-illustrative-simulation',
  balance_version: catalog.balance_version,
  assumptions: 'Fixed ticket and perk for each run. Start with five stakes: $5/$10/$25/$50. Stop at 20 tickets or inability to afford the next. No recovery jobs, unlock process, upgrade purchase costs, time, co-op or saved reserves. Perks are present from the start for comparison; this is not a campaign simulation. RNG is for reproducible analysis only.',
  tickets: []
};
for (const t of catalog.tickets) {
  assert.equal(t.outcomes.reduce((s, o) => s + o.weight, 0), totalWeight);
  assert(t.outcomes.every(o => Number.isInteger(o.weight) && o.weight > 0));
  assert.equal(new Set(t.outcomes.map(o => o.payout_cents)).size, t.outcomes.length);
  assert.equal(Math.max(...t.outcomes.map(o => cents(o.payout_cents))), cents(t.max_base_payout_cents));
  assert.equal(evaluate(t, t.example), cents(t.example.payout_cents));
  if (t.revealed_art_example) assert.equal(evaluate(t, t.revealed_art_example), cents(t.revealed_art_example.payout_cents));
  const weighted = t.outcomes.reduce((s, o) => s + BigInt(o.payout_cents) * BigInt(o.weight), 0n);
  const expectedCents = Number(weighted) / totalWeight;
  const price = cents(t.price_cents);
  report.tickets.push({
    id: t.id, name: t.name, price_dollars: price / 100,
    expected_base_payout_dollars: expectedCents / 100,
    base_return_percent: expectedCents / price * 100,
    positive_base_payout_percent: t.outcomes.filter(o => cents(o.payout_cents) > 0).reduce((s, o) => s + o.weight, 0) / 100,
    profitable_base_payout_percent: t.outcomes.filter(o => cents(o.payout_cents) > price).reduce((s, o) => s + o.weight, 0) / 100,
    expected_net_regular_10_dollars: (expectedCents + price * 0.10 - price) / 100,
    expected_net_club_15_dollars: (expectedCents + price * 0.15 - price) / 100,
    feasible_template_counts: feasibleTemplateCounts(t),
    scenarios: [0, 1000, 1500].map((bps, i) => experiment(t, bps, seeds[i]))
  });
}
report.status = 'PASS: weights, maxima, rule examples and payout-template reachability';
writeFileSync(new URL('balance-check.json', dir), JSON.stringify(report, null, 2) + '\n');
console.log(report.status);
for (const t of report.tickets) console.log(`${t.name}: base return ${t.base_return_percent.toFixed(2)}%; 20-ticket failure from five stakes ${t.scenarios.map(s => s.percent_unable_to_complete_target.toFixed(2) + '%').join(' / ')} (base / Regular / Club)`);
