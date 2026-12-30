# Match icon sheets

The built-in image generation tool painted seven 6 × 3 sheets with a single template. Each power sheet has one row per god. Read the subjects left to right, then top to bottom. Zeus’s sheet and the other rows use the same pigment and lighting as the title figures.

> Production game icon atlas. Output landscape ratio 2:1, exact 6 columns by 3 rows, perfectly regular grid of 18 equal square edge-to-edge cells filling entire image, no outer margins or extra rows. Each cell has one distinct centered silhouette on a uniform nearly-black warm charcoal background, subject inside central 62% of cell, with at least 18% clear space per edge. Do not draw visible grid lines, separators, borders, captions, text or letters. Hand-painted flat mineral pigment on dark limestone in the visual language of ancient temple frieze relief, stylized graphic gouache, striking ivory silhouettes with old gold, russet terracotta and restrained verdigris, hard simple silhouettes readable at 48px; unified lighting from the upper left and no elaborate scenery. Exact cell subjects in row-major order, semicolons start a new row.

| Sheet | Subjects |
|---|---|
| Greeks | White thunderbolt hitting oak, branching chain lightning, shattered bronze shield, wildfire below a storm sky, ivory eagle head, helmeted heroes under lightning; Athena's owl, wall of bronze shields, two crossing feint tracks, gorgon aegis, fortified sanctuary gate, statue of Athena brandishing spear; trident splitting rock, white horse made of seafoam, corridor between waves, freshwater spring from pierced rock, huge earthquake fissure, tidal wall |
| Egyptians | Ra's sun eye with a ray, dawn over a horizon, golden solar barque, fire lioness, gold winged scarab, blinding white sun overhead; green Nile flood, reassembling mummy pieces, green djed pillar, heart on Egyptian scales, black soil with grain sprout, gold open tomb door; red sandstorm, dune swallowing wheat, three sand serpents, stone coffin, spiral dust devil, black spear |
| Zoroastrians | Flame lantern, balance scales, guardian wings, broken dark mask, golden road, renewing dawn; listening ears, upright spear, green pasture, sun mace, beacon watchtower, solar chariot; whispering demon, withered stalk, binding chain, crooked trench, overlapping masks, coiled black dragon |
| Norse | Two ravens, runestone with a binding loop, ghost warrior with an axe, long spear, one eye under a hanging tree, host of spectral warriors; hammer, forked thunder over broken rock, dwarf forge anvil, fallen giant, lightning road, hammer smashing a fortress; copper green foxfire flame, black seal with golden eyes, twin silhouettes edged with ember, green discord knot, three dark wolves, green fireline and inverted banner |
| Paradise Lost | Brass compass point, piercing measured line, gold sighting pattern, overlapping white silhouettes, folded stone ridge, radiant brass circle; fallen angel diving, red rebel standard, fire seam in black ground, rebel angel with torn wings, bronze battlements, flame whirlpool; furnace brand, brass marching boots, pool of slag, ember in an open palm, scorched cuirass, blazing foundry |
| Deathless | Reaper tally cuts, funeral cart wheel, barrow gate, iron reaping hook, winding grave road, procession of shades; long black needle, skeletal hand rising, white egg, black ransom chest, undead army, silver needle through midnight sky; black star, snapped horseshoe, night veil, black frost crystal, plague wind, sunless eclipse |
| Tree and blessings | Picked oak branch, running sandal, harvest sheaf, shield, sword, linked bronze knot; laurel wreath, golden crown, temple columns, hammer, heart, forward arrow; golden winged wreath, ivory shield with laurel, glowing sword and banner, pottery jar, open book, torch |

### W114 additions

These single tiles use the same pigment, lighting and charcoal face as the atlas template above. They fill powers added to the god sheets after the six-icon rows were painted.

| God | Power | Subject |
|---|---|---|
| Zeus | Rain of Zeus | Storm cloud pouring over Greek farm rows while rain extinguishes a small fire |
| Athena | Olive of Athens | Rooted olive tree with a few leaves and olives |
| Odin | Gungnir | Long spear flying straight through two enemy silhouettes on its line |
| Thor | Mjölnir's Throw | Square-headed hammer flying forward and returning on curved motion trails |
| Thor | Thor's Rain | Storm rain over a Norse farm and ox cart, quenching a small flame |
| Loki | Wildfire | Flame spreading from a forest edge through a field and crop rows |

Split finished sheets with `images.py unpack --cells 6x3 --inset .015`. Retain the painted charcoal face inside each tile. Fit the power tiles to 112 px square and the tree and blessing tiles to 160 px square, then encode as WebP. Name the power files by the registered god and power IDs so the HUD and tree use the same tile.

The 144 px medallions crop the head and shoulders of the W50 illustrations from `assets/gods/<god>/statue.png`, framed by the HUD’s bronze inset.
