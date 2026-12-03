<!-- Memory match game (memory) · https://wemiller.com/tools/lightpost/docs/reference/sections/memory/ -->

# Memory match game (`memory`)

Flip cards to find the pairs. Works without a server.

In `content/site.json`, a section is an object with `"type": "memory"` and the settings below.

## A starting point

```json
{
  "type": "memory",
  "access": "",
  "accessName": "",
  "heading": "Find the *pairs*",
  "intro": "",
  "pairs": "One | 1\nTwo | 2\nThree | 3\nFour | 4",
  "columns": "4"
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `pairs` | text |  | Pairs. One pair on each line, with \| between the two faces. A line with one word makes two matching cards. Up to 12 pairs. |
| `columns` | choice | `4` `3` `5` `6` | Cards across |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
