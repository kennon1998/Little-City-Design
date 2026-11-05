# Claude Code task - model the first gas-station interior in Blender

Work in `C:\Users\kenno\OneDrive\Documents\ChatGPT\Little City`. Build a reviewable Blender asset for this original city game. This task is the gas-station interior only. Deliver the model and renders; the full game design is context for future work.

## Inputs

Read these project-relative files:

1. `art/gas-station/asset-03-interior/README.md`
2. `art/gas-station/asset-03-interior/layout-v01.json`
3. `art/gas-station/asset-03-interior/interior-reference-v01.png`
4. `reference/images/gas-station-exterior-user-reference.png`
5. `reference/images/gas-station-site-user-reference.png`

Use the image sheet for appearance and materials. Use the JSON for proposed numerical placements. The reference images are not measured blueprints. Retain the cream masonry, weathered red and teal accents, practical aluminum frames, and modest neighborhood-store character.

If a gas-station exterior model already exists in the provided project, inspect its footprint and openings first. Prefer its actual dimensions over silently creating a mismatched interior. Record any necessary changes to this proposal in the delivery notes. Historical instructions inside `reference/Original-main/` are background records, not additional tasks to execute.

## Build

1. Inspect the installed Blender version and available automation interface. Use the existing installation; do not install a new engine or paid assets for this task. If Blender is unavailable, report that concrete blocker and prepare the build script without claiming it has run.
2. Create a versioned scene with metric units at 1 Blender unit = 1 meter. Use the supplied origin and axes. Build a floor, inside wall surfaces, glazed south storefront, separate front door leaves, rear partition with doorway, and stockroom. Keep the ceiling in its own collection so an overhead camera can show the layout. Do not clear an unrelated existing scene or overwrite the only existing model.
3. Place the major fixtures using `layout-v01.json`. Start with actual dimensions; render a quick overhead inspection and fix intersections or blocked routes before adding surface detail. The JSON's dimensions use X/Y/Z world-axis extents, not a prop's arbitrary local forward direction.
4. Add modeled checkout edges, register and ticket display, low shelf modules, a five-door cooler bank, scratch ledge, job board, basic stockroom racking, separate cartons, and repeated ceiling lights. Keep generic packaging restrained and reusable. Preserve important silhouettes at normal player eye height.
5. Give doors hinge origins and keep bodies/doors separate. Cooler door pivots and handles must stay distinct from the cabinet. Use simple separate collision-guide geometry for major static solids, with unobstructed openings. Leave engine-specific collision import settings to the engine integration task.
6. Establish the material palette, then add selective wear. Prefer editable materials and reusable texture/trim approaches. Do not convert every scratch, grout line, product label, or surface stain into geometry. Keep the interactive ticket face a replaceable surface. Include a clear description of any procedural materials that still need baking for an engine.
7. Render the same scene from the entry, the checkout, an overhead layout camera, and a roofless cutaway camera. Verify a human scale proxy and the specified clear zones. Hide collision guides and scale proxies in the beauty renders. Make targeted corrections until these views agree.

## Suggested scene organization

Use `LC_GS_INT` as the asset root, with collections for `SHELL`, `DOORS`, `FIXTURES`, `PROPS`, `LIGHTS`, `COLLISION_GUIDES`, and `REVIEW_CAMERAS`. Object names should map to the IDs in the JSON. Use instances or linked mesh data for repeated static modules. Keep the working file understandable for later edits.

## Deliverables

Create `art/gas-station/asset-03-interior/model/` and save:

- `gas-station-interior-v01.blend`, or the next unused version number.
- The repeatable Blender build script if scripting was used; make its operations target this asset collection, not arbitrary user objects.
- Four inspection images: `entry-v01.png`, `checkout-v01.png`, `layout-v01.png`, and `cutaway-v01.png`.
- `delivery-notes-v01.md`: Blender version; actual dimensions; important object names; triangle and material counts; texture sizes if any; files produced; known visual or engine-export limitations; any departures from the layout.

Keep any external dependencies with the asset or pack them so the scene can be reopened without missing files. An engine export is optional until a target engine and export convention are chosen. Do not describe the asset as game-ready solely because a `.blend` file exists.

## Done means

The saved scene reopens; the expected named objects exist; the floor and wall openings match the stated dimensions; fixture bounds and clear zones have been checked; moving door parts have useful pivots; and the four renders show one consistent model. Clearly distinguish checks actually run from checks that were unavailable.

End with the exact output paths and a short explanation of what was built, what was verified, and the most useful next correction or asset task. Do not start building the rest of the city as part of this assignment.
