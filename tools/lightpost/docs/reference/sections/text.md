<!-- Text (text) · https://wemiller.com/tools/lightpost/docs/reference/sections/text/ -->

# Text (`text`)

A heading with paragraphs.

In `content/site.json`, a section is an object with `"type": "text"` and the settings below.

## A starting point

```json
{
  "type": "text",
  "access": "",
  "accessName": "",
  "heading": "About",
  "body": "Tell your story here.",
  "align2": "left"
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `body` | Markdown |  | Text. **bold**, *italic*, [link text](https://…), lines starting with "- " make a list. |
| `align2` | choice | `left` `center` `statement` | Layout |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
