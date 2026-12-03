<!-- Poll (poll) · https://wemiller.com/tools/lightpost/docs/reference/sections/poll/ -->

# Poll (`poll`)

One question, live results, one vote each. Needs your own Lightpost server (Grow tab).

In `content/site.json`, a section is an object with `"type": "poll"` and the settings below.

## A starting point

```json
{
  "type": "poll",
  "access": "",
  "accessName": "",
  "heading": "Have your *say*",
  "intro": "",
  "question": "Which should we do next?",
  "options": "Choice one\nChoice two\nChoice three",
  "multiple": false,
  "results": "after",
  "closes": "",
  "buttonLabel": "",
  "thanks": "",
  "shared": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `question` | text |  | The question |
| `options` | text |  | Choices. One choice on each line. Up to 12. |
| `multiple` | true or false |  | Let people pick more than one |
| `results` | choice | `after` `always` `hidden` | Results |
| `closes` | text |  | Last day to vote (optional). Year-month-day. After it, the poll shows its results and takes no more votes. |
| `buttonLabel` | text |  | Button text |
| `thanks` | text |  | Thank-you message |
| `shared` | text |  | Same name on several pages (optional). Put a poll, quiz or survey on more than one page, give each copy the same name here, and they share their answers, totals and the one vote. |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
