<!-- Before and after (compare) · https://wemiller.com/tools/lightpost/docs/reference/sections/compare/ -->

# Before and after (`compare`)

Drag a handle to compare two photos.

In `content/site.json`, a section is an object with `"type": "compare"` and the settings below.

## A starting point

```json
{
  "type": "compare",
  "access": "",
  "accessName": "",
  "heading": "See the *difference*",
  "intro": "",
  "before": "",
  "after": "",
  "beforeLabel": "",
  "afterLabel": "",
  "caption": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `before` | picture id |  | Before photo |
| `after` | picture id |  | After photo |
| `beforeLabel` | text |  | Label for the first |
| `afterLabel` | text |  | Label for the second |
| `caption` | text |  | Caption |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
