<!-- Picture and text (media) · https://wemiller.com/tools/lightpost/docs/reference/sections/media/ -->

# Picture and text (`media`)

A photo next to a few paragraphs.

In `content/site.json`, a section is an object with `"type": "media"` and the settings below.

## A starting point

```json
{
  "type": "media",
  "access": "",
  "accessName": "",
  "heading": "Meet us",
  "body": "A few friendly paragraphs about the people behind this.",
  "image": "",
  "frame": "",
  "caption": "",
  "boxed": false,
  "side": "left",
  "shape": "natural",
  "buttons": []
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `eyebrow` | text |  | Small line above the heading |
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `body` | Markdown |  | Text. **bold**, *italic*, [link text](https://…), lines starting with "- " make a list. |
| `image` | picture id |  | Picture |
| `frame` | choice | `""` `phone` `tablet` `window` `watch` | Show the picture inside. Perfect for app and website screenshots. |
| `caption` | text |  | Caption under the picture |
| `boxed` | true or false |  | Put it all in one card |
| `side` | choice | `left` `right` | Picture goes on the |
| `shape` | choice | `natural` `square` `circle` `tall` | Picture shape |
| `buttons` | list |  | Buttons. At most 5. |

**Inside `buttons`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | Button text |
| `href` | link |  | Goes to |
| `style` | choice | `primary` `secondary` `link` | Look |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
