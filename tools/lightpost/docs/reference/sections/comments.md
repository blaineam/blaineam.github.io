<!-- Member comments (comments) · https://wemiller.com/tools/lightpost/docs/reference/sections/comments/ -->

# Member comments (`comments`)

Signed-in members read and write comments on this page. You can hide or remove any of them. Needs your own Lightpost server and an account page.

In `content/site.json`, a section is an object with `"type": "comments"` and the settings below.

## A starting point

```json
{
  "type": "comments",
  "access": "",
  "accessName": "",
  "heading": "Join the *conversation*",
  "intro": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
