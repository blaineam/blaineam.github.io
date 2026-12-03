<!-- Custom HTML embed (html) · https://wemiller.com/tools/lightpost/docs/reference/sections/html/ -->

# Custom HTML embed (`html`)

Advanced: paste a widget’s code. It runs in a sealed box, never in the editor.

In `content/site.json`, a section is an object with `"type": "html"` and the settings below.

## A starting point

```json
{
  "type": "html",
  "access": "",
  "accessName": "",
  "heading": "",
  "code": "",
  "title": "",
  "size": "medium"
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `code` | code |  | Embed code. Only paste code from services you trust. It is not run inside the editor. |
| `title` | text |  | Describe it (for screen readers) |
| `size` | choice | `medium` `small` `large` `xlarge` | Height |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
