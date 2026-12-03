<!-- Comparison table (table) · https://wemiller.com/tools/lightpost/docs/reference/sections/table/ -->

# Comparison table (`table`)

Compare plans, products or you against the alternatives.

In `content/site.json`, a section is an object with `"type": "table"` and the settings below.

## A starting point

```json
{
  "type": "table",
  "access": "",
  "accessName": "",
  "heading": "How we *compare*",
  "intro": "",
  "columns": "Us\nThe usual way",
  "highlight": "1",
  "items": [
    {
      "label": "Free to start",
      "values": "yes | no"
    },
    {
      "label": "Works offline",
      "values": "yes | partly"
    },
    {
      "label": "Price",
      "values": "Free | $20 a month"
    }
  ],
  "note": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `columns` | text |  | Column names (one per line) |
| `highlight` | choice | `1` `2` `3` `4` `0` | Highlight column |
| `items` | list |  | Rows |
| `note` | text |  | Small print |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | What is compared |
| `values` | text |  | One answer per column, separated by \| |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
