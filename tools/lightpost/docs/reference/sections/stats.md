<!-- Highlights (stats) · https://wemiller.com/tools/lightpost/docs/reference/sections/stats/ -->

# Highlights (`stats`)

A few big numbers or facts.

In `content/site.json`, a section is an object with `"type": "stats"` and the settings below.

## A starting point

```json
{
  "type": "stats",
  "access": "",
  "accessName": "",
  "heading": "",
  "style": "big",
  "items": [
    {
      "value": "10+",
      "label": "years of practice"
    },
    {
      "value": "300",
      "label": "happy customers"
    }
  ]
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `style` | choice | `big` `quiet` | Style |
| `items` | list |  | Highlights. At most 6. |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `value` | text |  | Big text |
| `label` | text |  | What it means |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
