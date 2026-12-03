<!-- Link list (links) · https://wemiller.com/tools/lightpost/docs/reference/sections/links/ -->

# Link list (`links`)

Big tappable buttons, like a link-in-bio page.

In `content/site.json`, a section is an object with `"type": "links"` and the settings below.

## A starting point

```json
{
  "type": "links",
  "access": "",
  "accessName": "",
  "avatar": "",
  "heading": "@yourname",
  "text": "All my links in one place.",
  "style": "buttons",
  "showSocial": true,
  "items": [
    {
      "label": "My latest thing",
      "href": "https://example.com",
      "note": "",
      "icon": "",
      "featured": true
    }
  ]
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `avatar` | picture id |  | Round picture or logo |
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `text` | text |  | Short bio |
| `style` | choice | `buttons` `tiles` `quiet` | How the links look |
| `showSocial` | true or false |  | Show my social icons here |
| `items` | list |  | Links |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | Title |
| `href` | link |  | Goes to |
| `note` | text |  | Small second line |
| `icon` | choice | `""` `link` `email` `phone` `message` `pin` `clock` `instagram` `facebook` `youtube` `tiktok` `x` `threads` `linkedin` `github` `pinterest` `music` `camera` `cart` `calendar` `star` `heart` `gift` `download` `sparkle` `coffee` `leaf` `paw` `scissors` `wrench` `sun` `moon` `mountain` `cake` `flower` `anchor` `bolt` `house` `brush` `grid` `globe` `book` `puzzle` `gauge` `terminal` `search` | Icon |
| `featured` | true or false |  | Highlight this one |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
