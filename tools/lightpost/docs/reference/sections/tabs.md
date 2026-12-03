<!-- Tabs (tabs) · https://wemiller.com/tools/lightpost/docs/reference/sections/tabs/ -->

# Tabs (`tabs`)

Several panels in one space, switched by tapping a tab.

In `content/site.json`, a section is an object with `"type": "tabs"` and the settings below.

## A starting point

```json
{
  "type": "tabs",
  "access": "",
  "accessName": "",
  "heading": "Take a *closer look*",
  "intro": "",
  "items": [
    {
      "title": "For homes",
      "text": "Say what you do for people at home.",
      "image": ""
    },
    {
      "title": "For businesses",
      "text": "Say what you do for companies.",
      "image": ""
    },
    {
      "title": "How we work",
      "text": "Say what happens after someone gets in touch.",
      "image": ""
    }
  ]
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `items` | list |  | Tabs. At most 8. |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `title` | text |  | Tab name |
| `text` | Markdown |  | Words. **bold**, *italic*, [link text](https://…), lines starting with "- " make a list. |
| `image` | picture id |  | Picture (optional) |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
