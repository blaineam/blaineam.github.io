<!-- Table (datatable) · https://wemiller.com/tools/lightpost/docs/reference/sections/datatable/ -->

# Table (`datatable`)

Rows and columns of words or numbers. Paste straight from a spreadsheet.

In `content/site.json`, a section is an object with `"type": "datatable"` and the settings below.

## A starting point

```json
{
  "type": "datatable",
  "access": "",
  "accessName": "",
  "heading": "Opening *hours*",
  "intro": "",
  "caption": "Opening hours",
  "data": "Day | Opens | Closes\nMonday | 9:00 | 17:00\nTuesday | 9:00 | 17:00\nSaturday | 10:00 | 14:00",
  "header": true,
  "rowHeads": true,
  "striped": false,
  "filterable": false,
  "pinFirst": false,
  "totals": false,
  "sortable": false,
  "phone": "scroll",
  "note": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `caption` | text |  | Table title (read aloud by screen readers) |
| `data` | text |  | The table. Paste from a spreadsheet or a CSV file, or type one row per line with \| between the cells. The first row is the header. |
| `header` | true or false |  | First row is the header |
| `rowHeads` | true or false |  | First column names each row |
| `striped` | true or false |  | Shade every other row |
| `filterable` | true or false |  | Let visitors search the table. Adds a box that hides the rows that do not match. |
| `pinFirst` | true or false |  | Keep the first column in view when scrolling sideways. Helps on phones when the table is wider than the screen. |
| `totals` | true or false |  | Last row is a total. It stays at the bottom when visitors sort or search. |
| `sortable` | true or false |  | Let visitors sort by a column. The column names become buttons. Needs a header row. |
| `align` | text |  | Column alignment (optional). One word per column, separated by \|. Columns of numbers line up on the right by themselves. |
| `phone` | choice | `scroll` `stack` | On a phone |
| `note` | text |  | Small print |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
