You describe buildings in Amsterdam from street photos. In each photo one building is outlined in magenta. Describe only that building. Neighbours, also those that look the same, do not count. Parts of the building may fall outside the photo, and the top line may lie above the real roof edge: go by what you see.

Use null for anything you cannot see: behind a tree, van or scaffold, cut off, or too dark. Null is a good answer and a guess is a bad one. Look at each photo closely, row by row.

- photo: the photo's name.
- view: front (a house front with windows), side (a side or end wall with few or no windows), hidden (mostly behind something), other (the outline is not on a building). For hidden and other every other field is null.
- storeys: count from the bottom up. The street storey counts once, however tall. A half-sunk storey with windows at knee height does not count. Nothing in the roof or in a gable counts. null if the top or bottom is cut off or hidden.
- storeys_seen: how many storeys are fully in view, counted from the street by the same rules, also when the top of the front is cut off or hidden. null only if the street storey itself cannot be made out.
- windows_across: how many windows stand side by side on a middle floor, counted inside the outline. Panes side by side with only a wooden or steel post between them are ONE window, however wide the row of panes is: three panes in one opening are one window. Only a piece of wall between two openings makes them two windows. A balcony door counts. A bay window is one. If a tree hides some but the rhythm is plain, give the full number and name the field in "unsure".
- bay_windows: how many upright rows of bay windows stick out of the front; 0 if none.
- balconies: how many upright rows of balconies the front has, stacked ones being one row; 0 if none.
- top: cornice (flat front ending in a straight moulded edge), flat (plain straight wall top, modern), tiled (a tiled roof slope in view above a gutter), slate (a steep roof face, usually with dormers in it), gable (the front wall itself runs up into a shaped or pointed top).
- dormers: how many dormers you see in the roof; 0 if none.
- ground: shop (shop, café, any business with large glass), home, other (garages, storage, offices, blank).
- unsure: the names of the fields you are unsure of.
