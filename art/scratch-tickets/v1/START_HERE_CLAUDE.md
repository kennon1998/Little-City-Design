# Little City — scratch-ticket handoff v1

This folder is self-contained. Start with `README.md`, then use `CLAUDE_TASK.md` for the bounded build assignment and `ticket-catalog.json` for exact gameplay data.

There are four individual ticket identities, each with an intact concept and a revealed example:

1. **Double Oops** — $1, blue, matching symbol pairs. Example pays $5.
2. **Gold Teeth** — $2, gold/black, count gold-tooth pictograms. Example pays $4.
3. **Big Maybe** — $5, purple, target-number match. Example pays $0.
4. **Luck-ish** — $10, green, cash leaves multiplied by the center. Example pays $50.

Latest user direction: make them fun and use symbols instead of words sometimes. The revealed examples show the final symbol treatment; carry those icon labels into the intact production state too. Keep short rules and clear amounts. The PNGs are flattened concept art, not finished layered materials. Recreate static print, dynamic values, foil and reveal masks separately; never use one example payout for all purchased tickets.

The original counter reference is included. Preserve its existing rack and four-card order. The written dimensions are proposals and must be fitted to the actual counter model.

`verify-balance.mjs` can be run with Node to reproduce `balance-check.json`. It checks table totals, expected returns, example results and reachability of each prize, then runs fixed-bankroll stress scenarios. It is not a playable system, a secure RNG, a networking test or a playtest.

Images were generated/edited with the built-in image_gen tool. Exact prompts are retained in `generation-prompts.json`, `reveal-prompts.json` and `big-maybe-correction-prompt.txt`. `asset-manifest.json` records the delivered image sizes and hashes.
