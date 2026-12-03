<!-- Steps and timeline (steps) · https://wemiller.com/tools/lightpost/docs/reference/sections/steps/ -->

# Steps and timeline (`steps`)

How it works, a schedule or your story over time.

In `content/site.json`, a section is an object with `"type": "steps"` and the settings below.

## A starting point

```json
{
  "type": "steps",
  "access": "",
  "accessName": "",
  "heading": "How it *works*",
  "intro": "",
  "style": "numbered",
  "first": "",
  "items": [
    {
      "label": "",
      "title": "Say hello",
      "text": "Tell us what you have in mind.",
      "image": "",
      "story": ""
    },
    {
      "label": "",
      "title": "We plan together",
      "text": "You get a clear plan and price.",
      "image": "",
      "story": ""
    },
    {
      "label": "",
      "title": "Enjoy the result",
      "text": "We deliver, and follow up.",
      "image": "",
      "story": ""
    }
  ]
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `style` | choice | `numbered` `timeline` `grouped` `archive` | Style |
| `first` | choice | `""` `6` `9` `12` | Show at first (year-beside-grid only) |
| `items` | list |  | Steps |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | Time, date or year (timelines only) |
| `title` | text |  | Title |
| `text` | text |  | Details |
| `image` | picture id |  | Small picture (grouped by year only) |
| `story` | text |  | More, shown when tapped (year-beside-grid only) |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
