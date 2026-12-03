<!-- Flashcards (flashcards) · https://wemiller.com/tools/lightpost/docs/reference/sections/flashcards/ -->

# Flashcards (`flashcards`)

Cards that flip, with a way to practise the ones missed. Works without a server.

In `content/site.json`, a section is an object with `"type": "flashcards"` and the settings below.

## A starting point

```json
{
  "type": "flashcards",
  "access": "",
  "accessName": "",
  "heading": "Learn it by *heart*",
  "intro": "",
  "cards": "Front of the first card | Back of the first card\nFront of the second card | Back of the second card",
  "shuffle": false
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `cards` | text |  | Cards. One card on each line: the front, then \|, then the back. |
| `shuffle` | true or false |  | Shuffle the cards each time |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
