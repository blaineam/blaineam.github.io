<!-- Music and audio (audio) · https://wemiller.com/tools/lightpost/docs/reference/sections/audio/ -->

# Music and audio (`audio`)

Spotify, SoundCloud, or your own recording.

In `content/site.json`, a section is an object with `"type": "audio"` and the settings below.

## A starting point

```json
{
  "type": "audio",
  "access": "",
  "accessName": "",
  "heading": "Listen",
  "url": "",
  "file": "",
  "caption": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `url` | link |  | Spotify or SoundCloud link |
| `file` | audio id |  | Or upload audio |
| `caption` | text |  | Caption |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
