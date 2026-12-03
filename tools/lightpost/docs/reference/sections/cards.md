<!-- Cards (cards) · https://wemiller.com/tools/lightpost/docs/reference/sections/cards/ -->

# Cards (`cards`)

Services, features or team members side by side.

In `content/site.json`, a section is an object with `"type": "cards"` and the settings below.

## A starting point

```json
{
  "type": "cards",
  "access": "",
  "accessName": "",
  "heading": "What we offer",
  "intro": "",
  "columns": "3",
  "style": "card",
  "items": [
    {
      "icon": "star",
      "emoji": "",
      "image": "",
      "title": "First thing",
      "text": "Describe it in a sentence or two.",
      "tags": "",
      "href": "",
      "linkLabel": ""
    },
    {
      "icon": "heart",
      "emoji": "",
      "image": "",
      "title": "Second thing",
      "text": "Describe it in a sentence or two.",
      "tags": "",
      "href": "",
      "linkLabel": ""
    },
    {
      "icon": "sparkle",
      "emoji": "",
      "image": "",
      "title": "Third thing",
      "text": "Describe it in a sentence or two.",
      "tags": "",
      "href": "",
      "linkLabel": ""
    }
  ],
  "buttons": []
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `eyebrow` | text |  | Small line above the heading |
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `columns` | choice | `3` `2` `4` | Columns on wide screens |
| `style` | choice | `card` `bento` `numbered` `showcase` `quicklinks` `facts` `apps` `tiles` `rows` `strip` `plain` `people` | Card style |
| `items` | list |  | Cards |
| `buttons` | list |  | Buttons. At most 5. |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `icon` | choice | `""` `link` `email` `phone` `message` `pin` `clock` `instagram` `facebook` `youtube` `tiktok` `x` `threads` `linkedin` `github` `pinterest` `music` `camera` `cart` `calendar` `star` `heart` `gift` `download` `sparkle` `coffee` `leaf` `paw` `scissors` `wrench` `sun` `moon` `mountain` `cake` `flower` `anchor` `bolt` `house` `brush` `grid` `globe` `book` `puzzle` `gauge` `terminal` `search` | Icon |
| `emoji` | text |  | Or an emoji |
| `image` | picture id |  | Picture or app icon |
| `title` | text |  | Title |
| `text` | text |  | Text |
| `tags` | text |  | Small tags (separated by commas) |
| `href` | link |  | Link (optional) |
| `linkLabel` | text |  | Link text |

**Inside `buttons`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | Button text |
| `href` | link |  | Goes to |
| `style` | choice | `primary` `secondary` `link` | Look |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
