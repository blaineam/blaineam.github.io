<!-- Settings every section shares · https://wemiller.com/tools/lightpost/docs/reference/common-settings/ -->

# Settings every section shares

A section is `{ "type": "…", …settings }`. These work on all of them.

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `anchor` | text | | A name to link to, such as `prices`. A link to it is `#prices`. |
| `hidden` | true or false | | Keep the section in the file but out of the site. |
| `tone` | choice | `plain` `soft` `brand` `contrast` `deep` | The background tone. |
| `bgColor` | colour |  | Background colour. Pick any colour. Text and buttons adjust themselves, and a mid-tone is nudged lighter or darker, so everything stays readable. |
| `bgImage` | picture id |  | Background photo. Words turn white over a soft dark layer, so they stay readable on any photo. |
| `bgVideo` | video id |  | Background video. A short silent loop (MP4 or WebM). The background photo shows while it loads. Visitors can pause it, and it waits for those who prefer less motion. |
| `bgDesign` | choice | `""` `rise` `diagonal` `aurora` `corner` `halo` `duotone` `ribbons` `dusk` `night` `dots` `polka` `grid` `stripes` `pinstripe` `checks` `gingham` `zigzag` `scallops` `rings` `rays` `confetti` `plus` `icons` | Background design. Drawn in your own colours. A photo or video takes its place. |
| `bgIcon` | choice | `link` `email` `phone` `message` `pin` `clock` `instagram` `facebook` `youtube` `tiktok` `x` `threads` `linkedin` `github` `pinterest` `music` `camera` `cart` `calendar` `star` `heart` `gift` `download` `sparkle` `coffee` `leaf` `paw` `scissors` `wrench` `sun` `moon` `mountain` `cake` `flower` `anchor` `bolt` `house` `brush` `grid` `globe` `book` `puzzle` `gauge` `terminal` `search` | Which icon repeats. Used when the design is “Repeating icons”. |
| `bgEffect` | choice | `none` `parallax` `deep` `zoom` `reverse` `drift` `turn` | Scrolling movement. Moves the photo, video or design behind this section. Also applies to a full-photo welcome banner. Visitors who prefer less motion see it still. |
| `float` | choice | `""` `float` | Pictures and cards. A layered parallax effect as visitors scroll. |
| `entrance` | choice | `""` `none` `fade` `rise` `zoom` `left` `right` | How content appears |
| `space` | choice | `""` `compact` `roomy` | Breathing room |
| `height` | choice | `""` `tall` `screen` | Height |
| `edge` | choice | `""` `line` `slant` `curve` `wave` `arch` | Top edge |
| `align` | choice | `""` `left` `center` | Heading position |
| `access` | choice | `""` `members` `tier` `group` `product` | Who can see this. Locked words, photos and files are not published with your site. They stay on your own Lightpost server and are handed only to people who may open them. Needs the members area (Grow tab). |
| `accessName` | text |  | Level, group or product name. Letters, numbers and dashes. Several names with commas mean any of them. Levels are set up in the Grow tab. |

## Links

A web address, `mailto:`, `tel:`, `#anchor` (a section's `anchor`),
`page:<page id>` or `page:<page id>#anchor`.

### Headings

Wrap words in `*stars*` to highlight them.

## Highlighted words

Wrap words in a heading in `*stars*` to highlight them: `"Pots made *slowly*"`.

## A page's own style and menu

A page may have its own `look` and `menu`, to dress it differently from the rest of the site. See [a page's own style and menu](https://wemiller.com/tools/lightpost/docs/reference/page-style-and-menu.md).
