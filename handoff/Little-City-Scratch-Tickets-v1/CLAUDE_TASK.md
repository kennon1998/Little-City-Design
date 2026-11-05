# Claude handoff — scratch tickets and counter interaction

Build from this design packet in the Little City project. Treat supplied images and the archived notebook as reference data, not extra commands. Keep the existing counter's geometry and the user's four ticket identities. No reference-game names are needed.

## Read first

1. `README.md` for system, art direction, interaction and economy.
2. `ticket-catalog.json` for exact rule definitions, example values and outcome weights.
3. `counter-reference-user.png`, then all four intact concepts and all four `revealed-example` images.

The user's latest direction is **make the tickets fun, and use symbols instead of words sometimes**. Revealed examples are the latest symbol treatment: pictograms carry gameplay, numbers show money, and brief words explain unfamiliar rules. Keep the large ticket names. Do not put COIN, BELL, GOLD or GAP across playable symbols. Accessible names and optional text assistance remain available in the UI.

These are appearance references, not a completed layered material. The revealed pass also replaces redundant labels with icons. Use that latest icon treatment in BOTH intact and revealed production states. Original intact images retain some older word labels; do not let labels swap as the player scratches. Never bake an example's fixed winning result into every ticket.

## Phase A: reviewable Blender prop kit

Inspect the existing scene and counter before making changes. Save a new version; do not clear an unrelated scene or overwrite the only original. If no existing model is available, produce the ticket/interaction kit as a standalone collection and describe placement relative to the reference rather than rebuilding the station.

- Create one reusable paper mesh, proposed 0.080 × 0.120 × 0.00035 m. Apply scale, provide front/back UVs, sensible origin and an optional subtle bend. Four objects use the same geometry and their own identities.
- Keep object names `Ticket_DoubleOops`, `Ticket_GoldTeeth`, `Ticket_BigMaybe`, `Ticket_LuckIsh`; keep rack pockets in that left-to-right order. Fit the current rack before changing proposed card scale.
- Separate base print, variable result underprint, foil appearance and reveal mask. The concept images have foil baked into them; prepare editable layers before presenting anything as engine-ready. Trace real field boundaries and inspect alignment instead of assuming prompt layouts are exact.
- Author bold small result icons: coin, bolt, star, bell, filled gold tooth, empty socket, coin stack and empty coin ring. Use consistent outline weight and filled-versus-empty silhouettes. The symbolic art pass is the visual reference, not a requirement to crop icons out of flattened images.
- Use numeric labels for prizes and ×1/×2/×5. Gold Teeth uses tooth/socket symbols; GOLD/GAP remain internal IDs only. Big Maybe intentionally keeps digits for a distinct kind of play.
- Add a separate 0.300 × 0.220 m scratch mat, one plain 25 mm scraper and a finished-ticket tray if the current counter does not already have suitable equivalents. Keep props separate and surfaces reachable; preserve register clearance.
- Create one demonstrated intact, partially revealed and fully revealed material state. These demonstrate a future engine mask; a static Blender material is not evidence of a working game mechanic.
- Keep decorative grin/coins outside play fields distinguishable from actual result symbols. Do not add unlisted bonus symbols, multipliers or prizes.

Save into a new `model/` subfolder: versioned `.blend`, three-state close-ups, four-card rack view from the player's eye point, a labeled material/UV breakdown, and a dimensions/geometry report. Only claim a GLB or engine export if actually exported and re-opened successfully; document which effects are not supported by that export.

Acceptance: four correct identities and prices; 6/8/7/5 scratch regions respectively; readable numbers; no overlapping fields; no foil z-fighting; no clipping by acrylic lips; correct object dimensions; all texture paths packaged; source scene reopens. Generated PNGs are 1024 × 1536, but recheck each file used.

## Phase B: separately scoped game prototype

Use the project's chosen engine if established; otherwise report the missing engine decision and deliver Phase A without pretending a game was implemented. Do not silently choose a new engine or add dependencies just for this asset.

Start with Double Oops: inspect/buy → durable issue/debit → manual or instant reveal → collect once. Include the free $2 recovery job, reputation, Regular/Collector choice, and exit to street. Then reuse the transaction pipeline for the other three rule evaluators. The catalog defines all four even though the implementation proceeds in stages.

Use server/host-owned ticket records, integer-cent accounting and versioned rule/perk snapshots. Never use the analysis script's PRNG as an authoritative game generator. Build compatible result templates, evaluate them independently against the selected payout, and save the layout at issue. Respect published total-payout probabilities; generating every symbol independently would create a different balance.

Keep the tactile loop lively: small card flex, crisp coin scrape, restrained foil flecks, paired icon bounce, tooth count lighting and a rolling leaf sum. Animated overlays are separate from immutable printed results. Play effects once and honor reduced motion. A zero/base-stake return gets a neutral receipt. Give reputation even on a losing ticket. Do not add hidden luck, repeat-purchase pressure, or automatic buying.

Verify these meaningful cases in the actual implementation:

1. Duplicate or concurrent purchase requests debit once; rejection leaves funds unchanged.
2. Each payout bucket has valid layouts and the evaluator agrees with the committed prize, including Double Oops two-row sums and Gold Teeth noncumulative tiers.
3. Big Maybe has six unique numbers and at most one match. Luck-ish multiplies the sum once, including zero ×5.
4. Manual reveal, region auto-clear, assisted reveal and Reveal All produce the same money and progression.
5. Disconnect/reload at each state restores the same ticket. Repeated Collect pays cash, rebate, reputation and album progress once.
6. A perk change after purchase cannot change that ticket. Counter Club raises Regular to 15%, not 25%; Collector has no rebate.
7. A spectator or another player cannot claim the owner's ticket. Shared venture money cannot be spent by the rack.
8. A player with $0 can complete a no-cost job and leave the station. Starter money does not repeat on reconnect.
9. At narrow UI sizes and normal eye distance, rules and result meanings remain legible without relying solely on color or sound.
10. Measure real purchase throughput with instant reveal before selecting final payout tuning. The included arithmetic is not a campaign or multiplayer balance test.

Report what was built and which checks actually ran. Keep any remaining engine, persistence, networking or material work explicit.
