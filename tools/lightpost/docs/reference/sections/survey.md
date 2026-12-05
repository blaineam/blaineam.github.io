<!-- Survey (survey) · https://wemiller.com/tools/lightpost/docs/reference/sections/survey/ -->

# Survey (`survey`)

Questions of many kinds, required answers, jumps to other questions and a thank-you step. Needs your own Lightpost server (Grow tab), or opens the visitor’s email app.

In `content/site.json`, a section is an object with `"type": "survey"` and the settings below.

## A starting point

```json
{
  "type": "survey",
  "access": "",
  "accessName": "",
  "heading": "Tell us what you *think*",
  "intro": "",
  "questions": [
    {
      "label": "How was your visit?",
      "type": "rating",
      "options": "",
      "required": true,
      "low": "Poor",
      "high": "Great",
      "branch": ""
    },
    {
      "label": "Anything we could do better?",
      "type": "longtext",
      "options": "",
      "required": false,
      "low": "",
      "high": "",
      "branch": ""
    }
  ],
  "buttonLabel": "",
  "thanks": "Thank you! Your answers are in.",
  "emailTo": "",
  "closes": "",
  "shared": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `questions` | list |  | Questions. At most 40. |
| `buttonLabel` | text |  | Send button text |
| `thanks` | text |  | Thank-you message |
| `emailTo` | text |  | Email address (used when there is no Lightpost server). Without your own server, the answers open in the visitor’s email app, ready to send to you. |
| `closes` | text |  | Last day to answer (optional). Year-month-day. After it, the survey shows "This survey is closed." instead of its questions. |
| `shared` | text |  | Same name on several pages (optional). Put a poll, quiz or survey on more than one page, give each copy the same name here, and they share their answers, totals and the one vote. |

**Inside `questions`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | Question |
| `type` | choice | `text` `longtext` `choice` `dropdown` `multiple` `yesno` `rating` `scale` `number` `date` | Answered by |
| `options` | text |  | Choices. One on each line, for the kinds that pick from choices. |
| `required` | true or false |  | Must be answered |
| `low` | text |  | Words at the low end (rating or scale) |
| `high` | text |  | Words at the high end (rating or scale) |
| `branch` | text |  | Jump to another question (optional). One rule on each line: an answer, then ->, then a question number or “end”. For ratings and numbers you can write >=4, <=2, >3 or <3. |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
