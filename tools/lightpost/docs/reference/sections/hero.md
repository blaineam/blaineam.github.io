<!-- Welcome banner (hero) · https://wemiller.com/tools/lightpost/docs/reference/sections/hero/ -->

# Welcome banner (`hero`)

The big first thing visitors see.

In `content/site.json`, a section is an object with `"type": "hero"` and the settings below.

## A starting point

```json
{
  "type": "hero",
  "access": "",
  "accessName": "",
  "layout": "center",
  "icon": "",
  "iconShape": "app",
  "greeting": "",
  "heading": "Welcome",
  "text": "Say in one sentence what you do and who it is for.",
  "image": "",
  "frame": "",
  "peek": false,
  "low": false,
  "buttons": [],
  "jumps": [],
  "facts": []
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `layout` | choice | `center` `split` `cover` `editorial` `glass` `fade` `simple` | Layout |
| `icon` | picture id |  | Icon or round photo above the words |
| `iconShape` | choice | `app` `circle` `plain` | Its shape |
| `greeting` | text |  | Handwritten line above it all (optional) |
| `eyebrow` | text |  | Small line above the heading |
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `text` | text |  | Supporting sentence. Links work too: [words](https://…). |
| `image` | picture id |  | Picture. Leave empty and we paint artwork in your brand colours. |
| `frame` | choice | `""` `phone` `tablet` `window` `watch` | Show the picture inside. Perfect for app and website screenshots. |
| `peek` | true or false |  | Let the picture run off the bottom edge |
| `low` | true or false |  | Set the words low and to the left (full photo only) |
| `buttons` | list |  | Buttons. At most 5. |
| `jumps` | list |  | Quick links under the buttons. At most 6. |
| `facts` | list |  | Numbers under the buttons. At most 4. |

**Inside `buttons`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | Button text |
| `href` | link |  | Goes to |
| `style` | choice | `primary` `secondary` `link` | Look |

**Inside `jumps`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | Words |
| `href` | link |  | Goes to |

**Inside `facts`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `value` | text |  | Number |
| `label` | text |  | What it counts |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
