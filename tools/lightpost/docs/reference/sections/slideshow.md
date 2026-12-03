<!-- Slideshow (slideshow) · https://wemiller.com/tools/lightpost/docs/reference/sections/slideshow/ -->

# Slideshow (`slideshow`)

Swipeable slides: photos, announcements or featured work.

In `content/site.json`, a section is an object with `"type": "slideshow"` and the settings below.

## A starting point

```json
{
  "type": "slideshow",
  "access": "",
  "accessName": "",
  "heading": "",
  "intro": "",
  "style": "full",
  "transition": "slide",
  "ratio": "wide",
  "autoplay": false,
  "seconds": "6",
  "items": [
    {
      "image": "",
      "title": "Your first slide",
      "text": "Add a photo, a few words and a button.",
      "href": "",
      "linkLabel": ""
    },
    {
      "image": "",
      "title": "Your second slide",
      "text": "Visitors can swipe or use the arrows.",
      "href": "",
      "linkLabel": ""
    }
  ]
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `style` | choice | `full` `framed` `carousel` | Style |
| `transition` | choice | `slide` `fade` | Change slides by |
| `ratio` | choice | `wide` `classic` `tall` `screen` | Slide shape |
| `autoplay` | true or false |  | Move on by itself (visitors can pause it) |
| `seconds` | choice | `6` `4` `8` `12` | Seconds per slide |
| `items` | list |  | Slides |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `image` | picture id |  | Photo |
| `title` | text |  | Title (optional) |
| `text` | text |  | Words (optional) |
| `href` | link |  | Button goes to |
| `linkLabel` | text |  | Button text |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
