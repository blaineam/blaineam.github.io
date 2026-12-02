<!-- Styles · https://wemiller.com/tools/pathlight/docs/reference/styles/ -->

# Styles

Pathlight has 960 ready-made styles. A style is a **family** (the structure and feel: lettering, shapes, headers, cards) joined to a **palette** (the colours), written `family--palette`, for example `broadsheet--ink`. Set it in `design.theme`.

Colours are checked so text is always readable, whatever you pick. To search the library, use `node scripts/ai.mjs styles dark food`, or the **Styles** tab in the editor.

## Search words

`agency` `architecture` `art` `beauty` `bold` `business` `calm` `campaign` `classic` `community` `dark` `design` `editorial` `education` `events` `fashion` `film` `food` `friendly` `gaming` `handmade` `hospitality` `kids` `luxury` `minimal` `music` `personal` `photography` `playful` `portfolio` `professional` `shop` `startup` `tech` `trades` `travel` `warm` `wedding` `wellness` `writing`

## Palettes

| Palette | Name | Mode | Main colour | Accent |
|---|---|---|---|---|
| `terracotta` | Terracotta | light | `#a8451f` | `#2f6b4a` |
| `olive` | Olive Grove | light | `#56621f` | `#a4521c` |
| `espresso` | Espresso | light | `#5b3524` | `#b0671c` |
| `butter` | Butter | light | `#7a4b00` | `#c2412d` |
| `peach` | Peach | light | `#b23a48` | `#d9722f` |
| `rose` | Rose | light | `#b4235f` | `#7b4fd1` |
| `berry` | Berry | light | `#8b1d58` | `#2d6cb5` |
| `lilac` | Lilac | light | `#6a3fc0` | `#c4357f` |
| `iris` | Iris | light | `#4338ca` | `#e0457b` |
| `cobalt` | Cobalt | light | `#1d4ed8` | `#e2582c` |
| `navy` | Harbour Navy | light | `#15395f` | `#b06f14` |
| `sky` | Open Sky | light | `#0369a1` | `#e4693c` |
| `lagoon` | Lagoon | light | `#0b6c80` | `#e8663f` |
| `mint` | Mint | light | `#0f766e` | `#7c3aed` |
| `fern` | Fern | light | `#1d7a46` | `#b45309` |
| `pine` | Pine | light | `#14532d` | `#a16207` |
| `sage` | Sage | light | `#4d6a57` | `#a65f45` |
| `sand` | Sand | light | `#7c5c2e` | `#2f6f77` |
| `clay` | Clay | light | `#7a4636` | `#99744f` |
| `stone` | Stone | light | `#3f4650` | `#8a5a2b` |
| `ink` | Ink and Paper | light | `#191817` | `#9a4f2c` |
| `mono` | Black and White | light | `#111111` | `#555555` |
| `signal` | Signal Red | light | `#c8102e` | `#1d4ed8` |
| `tomato` | Tomato | light | `#c93a1d` | `#116a5b` |
| `marigold` | Marigold | light | `#8a5300` | `#6d28d9` |
| `citrus` | Citrus | light | `#3f6212` | `#ea580c` |
| `bubblegum` | Bubblegum | light | `#c0177a` | `#0e7490` |
| `grape` | Grape Soda | light | `#7e22ce` | `#0f766e` |
| `denim` | Denim | light | `#31527d` | `#a8452f` |
| `oxblood` | Oxblood | light | `#7f1d1d` | `#8a6a2f` |
| `midnight` | Midnight Violet | dark | `#a594ff` | `#4fe3d0` |
| `aurora` | Aurora | dark | `#5eead4` | `#c4b5fd` |
| `neon` | Neon | dark | `#f472b6` | `#22d3ee` |
| `acid` | Acid | dark | `#d8ff3e` | `#ff58b0` |
| `ember` | Ember | dark | `#ff8a4c` | `#ffd166` |
| `gold` | Black and Gold | dark | `#e8c268` | `#b8a27a` |
| `crimson` | Velvet Crimson | dark | `#ff7a85` | `#e7b36a` |
| `forest` | Night Forest | dark | `#86efac` | `#fcd34d` |
| `ocean` | Deep Ocean | dark | `#7dd3fc` | `#fda4af` |
| `plum` | Plum Night | dark | `#e9a8ff` | `#ffcf70` |
| `graphite` | Graphite | dark | `#e5e7eb` | `#93c5fd` |
| `carbon` | Carbon and Lime | dark | `#bef264` | `#38bdf8` |
| `cocoa` | Dark Cocoa | dark | `#f2b88a` | `#9bd1b5` |
| `slate` | Slate Blue | dark | `#a5b4fc` | `#f9a8d4` |

Each family below lists the palettes it comes in.

## Families

| Family | Name | What it is like | Words | Palettes |
|---|---|---|---|---|
| `broadsheet` | Broadsheet | A front page: big nameplate, ruled sections and printed photographs. | editorial, classic, writing | ink, oxblood, navy, stone, pine, mono, gold, graphite |
| `scrapbook` | Scrapbook | Pinned notes, tilted prints and handwriting. Warm and personal. | playful, personal, handmade | terracotta, peach, butter, sage, rose, sky, lilac, cocoa |
| `storefront` | Storefront | Bright shop-window layout with a framed welcome and clear buttons. | shop, friendly, business | tomato, cobalt, fern, bubblegum, marigold, lagoon, grape, ember |
| `gallerywall` | Gallery Wall | Matted photographs and quiet type that gets out of the way. | photography, minimal, art | mono, ink, stone, clay, sage, graphite, gold, carbon |
| `posterclub` | Poster Club | Gig-poster capitals, hard shadows and loud colour. | bold, music, events | acid, neon, signal, tomato, ember, carbon, citrus, bubblegum |
| `swiss` | Swiss Grid | Strict columns, numbered sections and plenty of order. | minimal, business, architecture | signal, mono, cobalt, stone, fern, marigold, graphite, carbon |
| `softfocus` | Soft Focus | Gentle gradients, arches and airy spacing for calm businesses. | calm, wellness, beauty | rose, lilac, sage, peach, mint, sky, clay, plum |
| `nightdrive` | Night Drive | Dark, glowing and cinematic, with glass panels. | dark, music, tech | midnight, neon, aurora, ocean, ember, plum, slate, carbon |
| `magazine` | Magazine | Words overlapping photographs, like a feature spread. | editorial, fashion, photography | oxblood, ink, berry, denim, olive, gold, crimson, graphite |
| `blueprint` | Blueprint | Grid paper and monospace for makers, developers and trades. | tech, trades, bold | cobalt, fern, navy, marigold, forest, ocean, carbon, graphite |
| `farmstand` | Farm Stand | Earthy colour, arches and stitched edges for food and growers. | food, handmade, warm | terracotta, olive, espresso, butter, fern, tomato, sand, cocoa |
| `boardroom` | Boardroom | Composed and trustworthy: clear structure for professional services. | business, professional, classic | navy, denim, pine, stone, oxblood, lagoon, slate, graphite |
| `bubble` | Bubble | Round, cheerful and bouncy for kids, parties and treats. | playful, kids, friendly | bubblegum, grape, sky, citrus, peach, mint, iris, plum |
| `monolith` | Monolith | One enormous statement at a time. Brutally simple. | bold, minimal, agency | mono, signal, cobalt, ink, acid, graphite, ember, carbon |
| `veranda` | Veranda | A photograph from top to bottom beside your words. | photography, hospitality, travel | sand, lagoon, sage, clay, navy, terracotta, cocoa, gold |
| `arcade` | Arcade | Chunky buttons, stripes and bright edges. | playful, bold, gaming | neon, acid, aurora, carbon, grape, cobalt, bubblegum, tomato |
| `letterpress` | Letterpress | Centred, ruled and printed, like fine stationery. | classic, wedding, events | ink, clay, sage, oxblood, navy, berry, gold, cocoa |
| `momentum` | Momentum | A confident modern product look with stacked sheets. | tech, startup, business | iris, cobalt, mint, grape, tomato, midnight, aurora, slate |
| `darkroom` | Darkroom | Black walls and full pictures: your work glows. | dark, photography, film | graphite, gold, crimson, ocean, ember, cocoa, forest, slate |
| `marketday` | Market Day | Stripes, tabs and offset prints for stalls and pop-ups. | shop, food, events | tomato, citrus, marigold, denim, berry, fern, butter, ember |
| `atrium` | Atrium | Wide, bright and architectural, with split colour. | architecture, business, minimal | stone, denim, sage, clay, navy, lagoon, graphite, slate |
| `liner` | Liner Notes | Lowercase headlines and rings, like a record sleeve. | music, personal, art | marigold, grape, tomato, denim, plum, ember, aurora, crimson |
| `studio` | Studio | Pictures first, staggered work and generous space. | portfolio, art, design | ink, cobalt, tomato, fern, berry, carbon, graphite, neon |
| `almanac` | Almanac | Ruled paper and numbered chapters for guides and writers. | writing, education, classic | sand, pine, denim, oxblood, espresso, olive, forest, cocoa |
| `headliner` | Headliner | A bold block of colour that announces one thing. | events, campaign, bold | signal, iris, fern, bubblegum, cobalt, acid, ember, aurora |
| `parlour` | Parlour | Velvet colour, circles and framed type for salons and bars. | beauty, hospitality, dark | crimson, gold, plum, cocoa, forest, berry, rose, clay |
| `fieldguide` | Field Guide | Outdoorsy, boxed and practical for tours and clubs. | travel, community, warm | pine, sand, sky, olive, lagoon, terracotta, forest, ocean |
| `zine` | Zine | Photocopier energy: tilted, stitched and unapologetic. | bold, art, community | mono, signal, bubblegum, citrus, iris, acid, neon, graphite |
| `concierge` | Concierge | Understated luxury with wide letters and slow space. | luxury, hospitality, minimal | ink, clay, stone, navy, gold, cocoa, graphite, oxblood |
| `workshop` | Workshop | Solid blocks and joined panels for trades and local services. | trades, business, bold | marigold, navy, tomato, fern, stone, denim, ember, carbon |
| `alcove` | Alcove |  | calm, minimal, beauty | rose, lilac, sage, peach, mint, sky, clay, iris |
| `anthology` | Anthology |  | writing, editorial | pine, sand, espresso, denim, stone, clay, berry, olive |
| `arbor` | Arbor |  | food, wellness | fern, clay, oxblood, peach, marigold, cocoa, ember, forest |
| `ballast` | Ballast |  | trades, business | tomato, pine, graphite, slate, carbon, cobalt, navy, signal |
| `bandstand` | Bandstand |  | music, events | aurora, crimson, signal, tomato, cobalt, grape, fern, bubblegum |
| `basalt` | Basalt |  | minimal, architecture | aurora, neon, gold, crimson, forest, ocean, plum, graphite |
| `beacon` | Beacon |  | campaign, community | fern, marigold, denim, mono, lagoon, tomato, pine, graphite |
| `bistro` | Bistro |  | food, hospitality | clay, oxblood, peach, marigold, cocoa, ember, forest, terracotta |
| `boathouse` | Boathouse |  | travel, hospitality | bubblegum, aurora, ocean, ember, lagoon, sky, mint, tomato |
| `bodega` | Bodega |  | shop, food | crimson, signal, tomato, cobalt, grape, fern, bubblegum, mono |
| `bookshop` | Bookshop |  | writing, shop | navy, pine, sand, espresso, denim, stone, clay, berry |
| `boutique` | Boutique |  | fashion, shop | sage, berry, espresso, gold, cocoa, graphite, crimson, forest |
| `brickworks` | Brickworks |  | trades, architecture | lagoon, tomato, pine, graphite, slate, carbon, cobalt, navy |
| `cabana` | Cabana |  | travel, playful | aurora, ocean, ember, lagoon, sky, mint, tomato, citrus |
| `cadence` | Cadence |  | music, minimal | midnight, aurora, neon, gold, crimson, forest, ocean, plum |
| `canvas` | Canvas |  | art, portfolio | peach, mint, sky, clay, iris, sand, berry, lagoon |
| `caravan` | Caravan |  | travel, community | fern, clay, oxblood, peach, marigold, cocoa, ember, forest |
| `carousel` | Carousel |  | kids, events | rose, neon, plum, acid, aurora, bubblegum, grape, citrus |
| `cedar` | Cedar |  | trades, handmade | ember, forest, terracotta, olive, espresso, butter, tomato, sand |
| `chapel` | Chapel |  | wedding, classic | clay, stone, navy, oxblood, sage, berry, espresso, gold |
| `cinema` | Cinema |  | film, bold | crimson, forest, ocean, plum, graphite, carbon, cocoa, slate |
| `citadel` | Citadel |  | professional, business | mono, lagoon, tomato, pine, graphite, slate, carbon, cobalt |
| `clocktower` | Clocktower |  | classic, community | olive, gold, cocoa, graphite, ink, oxblood, navy, pine |
| `cobblestone` | Cobblestone |  | hospitality, classic | forest, terracotta, olive, espresso, butter, tomato, sand, fern |
| `codex` | Codex |  | tech, writing | fern, grape, marigold, mono, tomato, mint, midnight, aurora |
| `colonnade` | Colonnade |  | architecture, luxury | sage, berry, espresso, gold, cocoa, graphite, crimson, forest |
| `compass` | Compass |  | travel, education | grape, denim, bubblegum, aurora, ocean, ember, lagoon, sky |
| `conservatory` | Conservatory |  | wellness, calm | plum, slate, cocoa, rose, lilac, sage, peach, mint |
| `cottage` | Cottage |  | personal, handmade | terracotta, olive, espresso, butter, tomato, sand, fern, clay |
| `courtyard` | Courtyard |  | hospitality, calm | pine, sand, espresso, denim, stone, clay, berry, olive |
| `crescent` | Crescent |  | beauty, dark | ocean, plum, graphite, carbon, cocoa, slate, ember, acid |
| `depot` | Depot |  | trades, tech | aurora, carbon, ocean, forest, graphite, iris, cobalt, fern |
| `dockside` | Dockside |  | food, travel | ocean, ember, lagoon, sky, mint, tomato, citrus, fern |
| `dune` | Dune |  | minimal, travel | lilac, sage, peach, mint, sky, clay, iris, sand |
| `easel` | Easel |  | art, kids | tomato, peach, mint, marigold, iris, rose, neon, plum |
| `echo` | Echo |  | music, art | plum, graphite, carbon, cocoa, slate, ember, acid, midnight |
| `fable` | Fable |  | writing, kids | olive, gold, cocoa, graphite, ink, oxblood, navy, pine |
| `ferry` | Ferry |  | travel, business | ember, lagoon, sky, mint, tomato, citrus, fern, cobalt |
| `festival` | Festival |  | events, music | cobalt, grape, fern, bubblegum, mono, marigold, acid, neon |
| `foundry` | Foundry |  | trades, bold | marigold, denim, mono, lagoon, tomato, pine, graphite, slate |
| `fresco` | Fresco |  | art, calm | sand, berry, lagoon, plum, slate, cocoa, rose, lilac |
| `gazette` | Gazette |  | editorial, community | gold, cocoa, graphite, ink, oxblood, navy, pine, sand |
| `glasshouse` | Glasshouse |  | wellness, business | lagoon, sky, mint, tomato, citrus, fern, cobalt, peach |
| `greenhouse` | Greenhouse |  | food, wellness | butter, tomato, sand, fern, clay, oxblood, peach, marigold |
| `grove` | Grove |  | wellness, community | clay, iris, sand, berry, lagoon, plum, slate, cocoa |
| `harbor` | Harbor |  | professional, travel | tomato, pine, graphite, slate, carbon, cobalt, navy, signal |
| `hearthside` | Hearthside |  | food, personal | ember, forest, terracotta, olive, espresso, butter, tomato, sand |
| `heirloom` | Heirloom |  | wedding, handmade | clay, stone, navy, oxblood, sage, berry, espresso, gold |
| `horizon` | Horizon |  | startup, travel | citrus, fern, cobalt, peach, grape, denim, bubblegum, aurora |
| `icehouse` | Icehouse |  | minimal, tech | mono, lagoon, tomato, pine, graphite, slate, carbon, cobalt |
| `inkwell` | Inkwell |  | writing, personal | olive, gold, cocoa, graphite, ink, oxblood, navy, pine |
| `jubilee` | Jubilee |  | events, kids | aurora, bubblegum, grape, citrus, sky, tomato, peach, mint |
| `juniper` | Juniper |  | beauty, wellness | sage, peach, mint, sky, clay, iris, sand, berry |
| `kiosk` | Kiosk |  | shop, campaign | bubblegum, mono, marigold, acid, neon, ember, carbon, aurora |
| `lantern` | Lantern |  | hospitality, events | graphite, carbon, cocoa, slate, ember, acid, midnight, aurora |
| `lighthouse` | Lighthouse |  | professional, community | graphite, slate, carbon, cobalt, navy, signal, stone, fern |
| `loft` | Loft |  | design, portfolio | iris, cobalt, fern, grape, marigold, mono, tomato, mint |
| `lookout` | Lookout |  | travel, bold | tomato, citrus, fern, cobalt, peach, grape, denim, bubblegum |
| `marina` | Marina |  | hospitality, travel | clay, iris, sand, berry, lagoon, plum, slate, cocoa |
| `meadow` | Meadow |  | food, calm | peach, marigold, cocoa, ember, forest, terracotta, olive, espresso |
| `mercantile` | Mercantile |  | shop, classic | cocoa, graphite, ink, oxblood, navy, pine, sand, espresso |
| `mezzanine` | Mezzanine |  | architecture, design | clay, stone, navy, oxblood, sage, berry, espresso, gold |
| `mosaic` | Mosaic |  | art, community | tomato, peach, mint, marigold, iris, rose, neon, plum |
| `museum` | Museum |  | art, minimal | espresso, gold, cocoa, graphite, crimson, forest, plum, ink |
| `newsstand` | Newsstand |  | editorial, shop | ember, carbon, aurora, crimson, signal, tomato, cobalt, grape |
| `observatory` | Observatory |  | tech, education | acid, midnight, aurora, neon, gold, crimson, forest, ocean |
| `orchard` | Orchard |  | food, shop | espresso, butter, tomato, sand, fern, clay, oxblood, peach |
| `outpost` | Outpost |  | travel, trades | mono, tomato, mint, midnight, aurora, carbon, ocean, forest |
| `pavilion` | Pavilion |  | events, wedding | sand, berry, lagoon, plum, slate, cocoa, rose, lilac |
| `pier` | Pier |  | portfolio, minimal | graphite, slate, carbon, cobalt, navy, signal, stone, fern |
| `pinnacle` | Pinnacle |  | business, startup | cobalt, navy, signal, stone, fern, marigold, denim, mono |
| `playhouse` | Playhouse |  | kids, events | sky, tomato, peach, mint, marigold, iris, rose, neon |
| `postcard` | Postcard |  | travel, personal | denim, stone, clay, berry, olive, gold, cocoa, graphite |
| `promenade` | Promenade |  | fashion, luxury | cocoa, graphite, crimson, forest, plum, ink, clay, stone |
| `quarry` | Quarry |  | trades, bold | ember, acid, midnight, aurora, neon, gold, crimson, forest |
| `quill` | Quill |  | writing, education | oxblood, navy, pine, sand, espresso, denim, stone, clay |
| `rooftop` | Rooftop |  | startup, music | marigold, mono, tomato, mint, midnight, aurora, carbon, ocean |
| `rosewood` | Rosewood |  | beauty, hospitality | espresso, gold, cocoa, graphite, crimson, forest, plum, ink |
| `saloon` | Saloon |  | hospitality, music | ember, carbon, aurora, crimson, signal, tomato, cobalt, grape |
| `sandbar` | Sandbar |  | travel, playful | ember, lagoon, sky, mint, tomato, citrus, fern, cobalt |
| `skylight` | Skylight |  | minimal, wellness | sage, peach, mint, sky, clay, iris, sand, berry |
| `solstice` | Solstice |  | events, art | forest, ocean, plum, graphite, carbon, cocoa, slate, ember |
| `sunroom` | Sunroom |  | wellness, personal | grape, denim, bubblegum, aurora, ocean, ember, lagoon, sky |
| `terrace` | Terrace |  | hospitality, food | cocoa, ember, forest, terracotta, olive, espresso, butter, tomato |
| `treehouse` | Treehouse |  | kids, community | bubblegum, grape, citrus, sky, tomato, peach, mint, marigold |
| `tribune` | Tribune |  | editorial, campaign | stone, fern, marigold, denim, mono, lagoon, tomato, pine |
| `vineyard` | Vineyard |  | food, wedding | berry, espresso, gold, cocoa, graphite, crimson, forest, plum |
| `waypoint` | Waypoint |  | travel, tech | aurora, carbon, ocean, forest, graphite, iris, cobalt, fern |
| `wharf` | Wharf |  | trades, travel | slate, carbon, cobalt, navy, signal, stone, fern, marigold |
| `willow` | Willow |  | calm, personal | lilac, sage, peach, mint, sky, clay, iris, sand |

## Classic themes

The eleven original themes still work: `journal` `daylight` `gallery` `midnight` `hearth` `bloom` `ledger` `marquee` `workbench` `coastal` `atelier`.

## Fine-tuning

These go over any style, in `design`:

| Setting | Choices |
|---|---|
| `fonts` | `modern` `editorial` `warm` `refined` `tech` `friendly` `poster` `character` `typewriter` `journal` `classic` `system` `native` |
| `corners` | `""` `sharp` `soft` `round` |
| `buttons` | `""` `solid` `outline` `soft` |
| `buttonSize` | `""` `compact` |
| `social` | `""` `round` `filled` `plain` |
| `motion` | `""` `none` `subtle` `lively` |
| `mode` | `""` `light` `dark` `auto` |
| `eyebrow` | `caps` (Spaced capitals) `rule` (Capitals after a line) `pill` (In a small capsule) `tag` (On a colour tag) `script` (Handwritten) |
| `type` | `calm` (Calm) `medium` (Confident) `grand` (Enormous) |
| `titles` | `""` `accent` |
| `light` | `""` `none` |

See also [layout parts](https://wemiller.com/tools/pathlight/docs/reference/layouts.md) and [looks, photos and video](https://wemiller.com/tools/pathlight/docs/build/looks-photos-video.md).
