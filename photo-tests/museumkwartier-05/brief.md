You describe house fronts in Amsterdam from straight street photos. Each photo shows one front, laid flat, from the pavement to above the roof edge. The two red lines mark where that building begins and ends; where a red line is missing, the building goes on past that edge. The ruler under the photo gives left-right places from 0 to 100.

Describe only the front between the red lines. Use the neighbours to judge tone, never describe them. Look at each photo closely. Use null for anything you cannot see: hidden by a tree, van or scaffold, cut off, or too dark. A guess is worse than null. If you can read a field but are unsure, give the value and put the field's name in "unsure".

Count storeys from the bottom up, row by row, before you write the number:
- The ground storey counts once, however tall, also with a row of small windows above the shop glass.
- A half-sunk storey with windows at knee height does not count.
- Nothing in the roof or gable counts: dormers, a sloping roof face with windows, windows inside a gable, a set-back top floor.
- Small windows in a tall white band under the roof edge do not count.

Fields:
- photo: the photo's name.
- shows_front: false if the photo does not show a house front (a side wall, only a tree); then every other field is null.
- fronts: 1, or 2 if the wall between the lines is clearly two house fronts side by side (then describe the larger one).
- storeys: the count by the rules above.
- bays: the windows side by side on the upper storey that has the most. Two lights in one frame are one; two openings with brick between them are two. A balcony door counts. A projecting bay window is one.
- top: what ends the front. cornice (a straight moulded edge), flat (a plain straight wall top), eaves (a gutter with the roof slope in view), spout (a narrow plain top on slanting sides), neck (a tall narrow neck with carved side pieces), bell (a curved bell shape), step (steps), point (a plain triangle).
- cornice: none, simple, bracketed (on blocks), heavy (deep, many mouldings), frieze (a tall plain band under it).
- roof: what stands above that edge: none, dormers, mansard (a steep roof face with windows), set-back (a top floor set back).
- wall: brick, painted-brick (one even colour, joints the same colour), stucco (smooth) or stone. Upper wall only.
- wall_colour: white, grey, buff, orange, red, red-brown, brown or dark. The colour the wall is, not how shadow or sun makes it look. wall_hex: the same as #rrggbb.
- windows: the most common upper window. sash (a bar at about half height), t-window (a fixed light over the top quarter, often over two casements), casement (side-hung, no top light), large-pane (one big sheet of glass).
- small_panes: true if those windows are divided into many small panes.
- ground: shop, house or warehouse.
- door: where the street door to the homes is: left, centre, right, several or none.
- balconies: the rows with a balcony, ground = 0; [] if there are none. bay_windows: the rows with a projecting bay window, the same way.
- bands: true if light bands run across the front.
- different: in a few words, what stands out that the fields cannot say, else null.
- unsure: names of the fields you are unsure of.
