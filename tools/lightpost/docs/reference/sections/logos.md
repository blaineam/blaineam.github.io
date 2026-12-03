<!-- Logo row (logos) · https://wemiller.com/tools/lightpost/docs/reference/sections/logos/ -->

# Logo row (`logos`)

Partners, press or brands you work with.

In `content/site.json`, a section is an object with `"type": "logos"` and the settings below.

## A starting point

```json
{
  "type": "logos",
  "access": "",
  "accessName": "",
  "heading": "As seen in",
  "items": []
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `items` | list |  | Logos |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `image` | picture id |  | Logo |
| `name` | text |  | Name |
| `href` | link |  | Link (optional) |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
