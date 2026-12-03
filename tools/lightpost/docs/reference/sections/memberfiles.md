<!-- Downloads (memberfiles) · https://wemiller.com/tools/lightpost/docs/reference/sections/memberfiles/ -->

# Downloads (`memberfiles`)

A list of files to download. Set “Who can see this” to keep them for members.

In `content/site.json`, a section is an object with `"type": "memberfiles"` and the settings below.

## A starting point

```json
{
  "type": "memberfiles",
  "access": "",
  "accessName": "",
  "heading": "Member *downloads*",
  "intro": "",
  "items": []
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `items` | list |  | Files. At most 50. |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | Name |
| `file` | file |  | The file |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
