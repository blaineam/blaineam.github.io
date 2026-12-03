<!-- Photo gallery (gallery) · https://wemiller.com/tools/lightpost/docs/reference/sections/gallery/ -->

# Photo gallery (`gallery`)

Many photos, with a full-screen viewer.

In `content/site.json`, a section is an object with `"type": "gallery"` and the settings below.

## A starting point

```json
{
  "type": "gallery",
  "access": "",
  "accessName": "",
  "heading": "Gallery",
  "intro": "",
  "layout": "masonry",
  "columns": "3",
  "lightbox": true,
  "filters": false,
  "sorting": false,
  "slideshow": false,
  "captions": true,
  "filterStyle": "chips",
  "first": "",
  "buttons": [],
  "items": []
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `layout` | choice | `masonry` `grid` `feature` `strip` | Layout |
| `columns` | choice | `3` `2` `4` | Columns on wide screens |
| `lightbox` | true or false |  | Open photos full screen when tapped |
| `filters` | true or false |  | Let visitors filter by category |
| `sorting` | true or false |  | Let visitors sort the photos |
| `slideshow` | true or false |  | Add a “Play slideshow” button |
| `captions` | true or false |  | Show captions under the photos |
| `filterStyle` | choice | `chips` `segmented` | Category buttons look like |
| `first` | choice | `""` `8` `12` `16` `24` | Photos shown at first |
| `buttons` | list |  | Buttons. At most 5. |
| `items` | list |  | Photos |

**Inside `buttons`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | Button text |
| `href` | link |  | Goes to |
| `style` | choice | `primary` `secondary` `link` | Look |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `image` | picture id |  | Photo |
| `caption` | text |  | Caption (optional) |
| `category` | text |  | Category (optional) |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
