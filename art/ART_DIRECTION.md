# Visual direction and asset workflow

Status: proposed production approach, based on the user's two gas-station reference sheets and request for designs Claude can model in Blender. November 2, 2026.

## Visual anchor

Use the supplied sheets as the first visual anchor: an ordinary, weathered neighborhood gas station with cream painted masonry, faded red fascia, a thin teal stripe, dark structural supports, aluminum storefront frames, yellow protection rails, patched asphalt, and restrained clutter. The building should feel used and recognizable.

For the interior, repeat those materials with old beige floor tile, practical fluorescent lighting, a worn counter, metal shelves, and glass-front coolers. Prioritize readable shapes and convincing contact surfaces. Concentrate close-up detail where players buy, scratch, stock, and handle objects.

The original notebook describes a stylized 3D game. These references support a grounded, detailed interpretation of that direction; they do not by themselves settle the final rendering style. Preserve their proportions and material character while using manageable geometry. Do not introduce exaggerated cartoon proportions as an unrequested redesign.

Use human-scale architecture in the first model. The player's apparent size in the city can be tuned with camera framing. Literal miniature anatomy remains a separate design decision.

## What every asset packet should contain

1. A visual sheet: clear silhouette, useful views, close-ups of important parts, and material cues. For buildings, add a layout or cutaway; for characters, use a turnaround; for interactable props, show moving parts.
2. A written specification: proposed dimensions, orientation, doors, clearances, object names, separate moving parts, materials, and game function.
3. A bounded Claude task: inputs, build sequence, deliverables, verification, and what belongs in the current asset.
4. A model review: actual Blender renders, a dimensions report, and specific corrections. An attractive concept image alone is not evidence that a model matches it.

Images guide appearance. Dimensions and named placements in the written specification resolve conflicts between generated views. A new interior must fit the exterior shell. If an existing Blender shell has different measured dimensions, report the discrepancy and adapt the proposal around that established model.

## Building sequence

Block out the shell and movement space first. Add separate fixtures and moving parts next. Establish broad material colors before surface wear. Add close-up interaction props, then repeated stock and small decals. Finally, render from the player's eye height and from inspection cameras.

Keep doors, cooler doors, movable boxes, and ticket props separate. Use reusable modules for shelves, lights, packaging, and building trim. Record geometry and texture counts; choose performance budgets once the engine, target hardware, and density are known.

Each assignment should advance one asset or one coherent group of assets. Existing source files should be retained when making a revised version. A revision should target identifiable issues rather than asking Claude to "make it better."

## Suggested asset queue

| Order | Asset | Purpose and useful views |
| --- | --- | --- |
| Current | Gas-station interior | Cutaway, entry view, layout, counter, coolers, stockroom; fits supplied exterior |
| Next | Checkout and scratcher prop kit | Front/side/rear, exploded components, working heights, ticket display and reveal surface |
| Then | Forecourt module kit | Pump, hose, bollard, canopy support, price sign, curb and drain; expands existing exterior |
| Then | First street-food cart | Closed/open views, preparation surfaces, storage and ownership upgrades |
| Later | Station clerk and player base | Turnarounds, scale comparison, clothing layers and rigging needs |
| Later | Repair shop and warehouse kit | Reusable industrial parts linking early jobs to larger business operations |
| Later | Small rocket demonstration site | Grounded early milestone, followed by staged expansion into the rocket company |

This is a suggested asset order, not a final launch-content list or a request to build all of it at once.
