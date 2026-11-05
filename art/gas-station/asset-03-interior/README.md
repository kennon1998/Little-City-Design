# Asset 03 - gas-station interior

**Status:** first design proposal for Claude to model in Blender. Dimensions are authored starting values, not measurements recovered from the supplied images. No `.blend` file exists yet.

## Files

- `interior-reference-v01.png`: generated companion sheet, for appearance and material direction.
- [layout-v01.json](layout-v01.json): canonical proposed footprint, openings, fixtures, and clear spaces.
- [CLAUDE_TASK.md](CLAUDE_TASK.md): ready-to-use Blender modeling assignment.
- [image-prompt-v01.txt](image-prompt-v01.txt): exact generation prompt and input-reference roles.
- User references: [exterior](../../../reference/images/gas-station-exterior-user-reference.png) and [site](../../../reference/images/gas-station-site-user-reference.png).

## Design intent

This is the first room the player gets to know. From the glazed front entrance, they can see a ticket counter to the left, stocking work deeper in the store, a job board near the front, and the door back to the city. The space should support two people pursuing different activities without one person blocking the only interaction point.

The counter is the close-up centerpiece: worn cream top, faded red front, register, receipt printer, and a separate ticket display. A standing ledge near the front windows provides a second reveal surface. Two low shelf islands keep sight lines open. A cooler bank defines the right wall. A shallow rear stockroom supports a simple carry-and-restock activity.

The chipped red and teal exterior palette continues inside. Wear collects where it makes sense: counter edges, shelf feet, door handles, and busy floor routes. Keep the room usable and readable rather than filling every surface with debris.

## Scale and layout

Set the proposed outer store envelope to **14 m wide by 10 m deep**, with **0.20 m walls** and a **3.0 m clear ceiling**. The exterior roof/parapet is outside this interior assignment. All new dimensions can be revised to fit an existing exterior model.

Origin is the outer southwest/front-left floor corner. X increases east/right, Y increases north/back, and Z increases upward. South is the glazed front. Looking inward through the entrance, checkout is west/left and coolers are east/right.

| Element | Proposed specification |
| --- | --- |
| Front entrance | Centered 1.80 m opening, two 0.90 m leaves, 2.30 m high |
| Stockroom | Rear band; clear interior Y = 7.80 to 9.80 m |
| Rear partition | Y = 7.60 to 7.80 m; stockroom doorway near east end |
| Stockroom and rear service doors | 1.10 m wide, 2.20 m high; openings align at X = 11.80 to 12.90 m |
| Checkout | 2.80 m long, 0.80 m deep, 1.00 m high |
| Shelf islands | Two, each 1.00 m wide, 3.10 m long, 1.40 m high |
| Cooler bank | Five repeated doors; 4.50 m total length, 0.80 m depth, 2.10 m high |
| Scratch ledge | 1.80 m wide, 0.45 m deep, 0.95 m high |

Keep the central entrance-to-stockroom route open, with generous space between fixtures. Use a 1.80 m standing scale proxy with a proposed 1.65 m eye point for screenshots. These are game-modeling values, not building-code specifications.

## Separate model parts

Keep the shell, glazing, entrance leaves, partition, service doors, checkout, register, ticket display, reveal ledge, shelf modules, cooler bodies, cooler doors, stockroom racks, boxes, job board, and lights separate. Ticket art belongs on swappable flat surfaces. A scratched ticket effect is a future game implementation, not a permanently carved mesh.

Boxes and collectible/usable objects need their own origins. Door origins belong on their hinges. Repeated packages can share mesh data; a nearby package that the player picks up should remain identifiable as an individual object.

## Review criteria

The Blender model should keep the centered entrance, left checkout, two low shelves, right-side coolers, and rear stockroom. Check the fit from overhead and at eye level. Opening doors must not cut through adjacent solid objects. Close views should show clean edges and separate working props; wide views should clearly connect the interior to the supplied storefront.

The generated image is a concept sheet, not an exact orthographic construction drawing. If a rendered panel differs from `layout-v01.json`, use the written layout for construction and retain the image's materials and character.
