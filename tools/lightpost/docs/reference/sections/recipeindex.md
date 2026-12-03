<!-- Recipe index (recipeindex) · https://wemiller.com/tools/lightpost/docs/reference/sections/recipeindex/ -->

# Recipe index (`recipeindex`)

Cards for every recipe on your site, newest first. Visitors can search them and filter by course, cuisine, diet and tag, or show only their favourites.

In `content/site.json`, a section is an object with `"type": "recipeindex"` and the settings below.

## A starting point

```json
{
  "type": "recipeindex",
  "access": "",
  "accessName": "",
  "heading": "All the *recipes*",
  "intro": "",
  "columns": "3",
  "group": "",
  "sort": "newest",
  "filters": true,
  "details": true,
  "describe": true
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `columns` | choice | `3` `2` `4` | Columns on wide screens |
| `group` | choice | `""` `course` `cuisine` | Group the cards. Groups have their own headings, so they work without JavaScript. |
| `sort` | choice | `newest` `az` `pages` | Order |
| `filters` | true or false |  | Show a search box and filters |
| `details` | true or false |  | Show the times and tags on each card |
| `describe` | true or false |  | Show the short description on each card |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
