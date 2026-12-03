<!-- Kind words (quotes) · https://wemiller.com/tools/lightpost/docs/reference/sections/quotes/ -->

# Kind words (`quotes`)

Reviews and testimonials.

In `content/site.json`, a section is an object with `"type": "quotes"` and the settings below.

## A starting point

```json
{
  "type": "quotes",
  "access": "",
  "accessName": "",
  "heading": "Kind words",
  "items": [
    {
      "quote": "Replace this with something a real customer told you.",
      "name": "Customer name",
      "detail": "",
      "image": ""
    }
  ]
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `items` | list |  | Quotes |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `quote` | text |  | What they said |
| `name` | text |  | Who said it |
| `detail` | text |  | Their role or town |
| `image` | picture id |  | Their photo |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
