<!-- Help desk (helpdesk) · https://wemiller.com/tools/lightpost/docs/reference/sections/helpdesk/ -->

# Help desk (`helpdesk`)

Visitors open a request and come back to see your reply. Needs your own Lightpost server (Grow tab).

In `content/site.json`, a section is an object with `"type": "helpdesk"` and the settings below.

## A starting point

```json
{
  "type": "helpdesk",
  "access": "",
  "accessName": "",
  "heading": "How can we *help?*",
  "intro": "",
  "buttonLabel": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `buttonLabel` | text |  | Button text |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
