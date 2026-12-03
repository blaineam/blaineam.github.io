<!-- Which one are you? (picker) · https://wemiller.com/tools/lightpost/docs/reference/sections/picker/ -->

# Which one are you? (`picker`)

A short personality-style quiz that ends on one of your own results. Works without a server.

In `content/site.json`, a section is an object with `"type": "picker"` and the settings below.

## A starting point

```json
{
  "type": "picker",
  "access": "",
  "accessName": "",
  "heading": "Which one are *you?*",
  "intro": "",
  "questions": [
    {
      "question": "Pick a weekend",
      "answers": "A quiet night in -> 1\nA big party -> 2"
    }
  ],
  "results": [
    {
      "title": "The homebody",
      "text": "You like things calm.",
      "image": ""
    },
    {
      "title": "The socialite",
      "text": "You like things lively.",
      "image": ""
    }
  ],
  "share": true,
  "buttonLabel": "",
  "shared": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `questions` | list |  | Questions. At most 20. |
| `results` | list |  | Results. The first one is number 1, the second number 2, and so on. At most 8. |
| `share` | true or false |  | Offer a button to share the result |
| `buttonLabel` | text |  | Button text |
| `shared` | text |  | Same name on several pages (optional). Put a poll, quiz or survey on more than one page, give each copy the same name here, and they share their answers, totals and the one vote. |

**Inside `questions`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `question` | text |  | Question |
| `answers` | text |  | Answers. One answer on each line, then ->, then the number of the result it points to (more than one: 1,3). |

**Inside `results`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `title` | text |  | Title |
| `text` | text |  | Words |
| `image` | picture id |  | Picture (optional) |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
