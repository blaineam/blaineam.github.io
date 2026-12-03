<!-- Video (video) · https://wemiller.com/tools/lightpost/docs/reference/sections/video/ -->

# Video (`video`)

YouTube, Vimeo, or a short clip of your own.

In `content/site.json`, a section is an object with `"type": "video"` and the settings below.

## A starting point

```json
{
  "type": "video",
  "access": "",
  "accessName": "",
  "heading": "Watch",
  "url": "",
  "file": "",
  "poster": "",
  "caption": "",
  "title": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `url` | link |  | YouTube or Vimeo link |
| `file` | video id |  | Or upload a short video. Keep uploads under 25 MB. Use YouTube or Vimeo for anything longer. |
| `poster` | picture id |  | Cover picture |
| `caption` | text |  | Caption |
| `title` | text |  | Describe the video (for screen readers) |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
