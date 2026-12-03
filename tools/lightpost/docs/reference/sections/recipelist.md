<!-- Shopping list (recipelist) · https://wemiller.com/tools/lightpost/docs/reference/sections/recipelist/ -->

# Shopping list (`recipelist`)

The shopping list visitors build from your recipes. It is kept on their own device, and they can tick, print or copy it.

In `content/site.json`, a section is an object with `"type": "recipelist"` and the settings below.

## A starting point

```json
{
  "type": "recipelist",
  "access": "",
  "accessName": "",
  "heading": "Your *shopping list*",
  "intro": "",
  "merge": true,
  "plan": false,
  "empty": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `merge` | true or false |  | Add up the same ingredient from different recipes |
| `plan` | true or false |  | Show a week planner for the recipes on the list |
| `empty` | text |  | Words while the list is empty |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
