<!-- Checklist (checklist) · https://wemiller.com/tools/lightpost/docs/reference/sections/checklist/ -->

# Checklist (`checklist`)

A list visitors tick off, remembered on their device and good to print. Works without a server.

In `content/site.json`, a section is an object with `"type": "checklist"` and the settings below.

## A starting point

```json
{
  "type": "checklist",
  "access": "",
  "accessName": "",
  "heading": "Your *checklist*",
  "intro": "",
  "items": "# Getting ready\nFirst thing\nSecond thing\nThird thing",
  "remember": true
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `items` | text |  | Items. One item on each line. A line starting with # is a group heading. |
| `remember` | true or false |  | Remember what each visitor ticked on their device |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
