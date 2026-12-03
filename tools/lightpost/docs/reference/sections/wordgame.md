<!-- Word guess game (wordgame) · https://wemiller.com/tools/lightpost/docs/reference/sections/wordgame/ -->

# Word guess game (`wordgame`)

Guess the hidden word in a few tries, with clues after each guess. Works without a server.

In `content/site.json`, a section is an object with `"type": "wordgame"` and the settings below.

## A starting point

```json
{
  "type": "wordgame",
  "access": "",
  "accessName": "",
  "heading": "Guess the *word*",
  "intro": "",
  "words": "garden | Where plants grow\nbridge | Crosses a river\nwindow | You look through it",
  "tries": "6",
  "daily": true
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `words` | text |  | Words. One word on each line, with an optional hint after \|. Letters only. |
| `tries` | choice | `6` `5` `7` `8` `10` | Number of tries |
| `daily` | true or false |  | A new word each day (otherwise a random one) |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
