<!-- Quiz (quiz) · https://wemiller.com/tools/lightpost/docs/reference/sections/quiz/ -->

# Quiz (`quiz`)

Scored questions with right and wrong answers, result tiers and a score to share. Works without a server.

In `content/site.json`, a section is an object with `"type": "quiz"` and the settings below.

## A starting point

```json
{
  "type": "quiz",
  "access": "",
  "accessName": "",
  "heading": "Test *yourself*",
  "intro": "",
  "mode": "all",
  "questions": [
    {
      "question": "A question with three choices",
      "type": "single",
      "options": "First\nSecond\nThird",
      "correct": "2",
      "explain": ""
    }
  ],
  "review": true,
  "tiers": [
    {
      "from": "0",
      "title": "Good try",
      "text": "Have another go."
    },
    {
      "from": "80",
      "title": "Well done",
      "text": "You know this well."
    }
  ],
  "reward": "",
  "pass": "0",
  "share": true,
  "time": "0",
  "shuffle": false,
  "pick": "0",
  "board": false,
  "buttonLabel": "",
  "shared": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `mode` | choice | `all` `each` | How it runs |
| `questions` | list |  | Questions. At most 40. |
| `review` | true or false |  | At the end, show which answers were right |
| `tiers` | list |  | Results by score. The highest one the visitor reaches is shown. Start one at 0 so everyone gets a result. At most 8. |
| `reward` | text |  | Reward message (optional). A code, a link or a kind word shown only to people who reach the pass mark. It is part of the page, so it is a treat, not a secret. |
| `pass` | choice | `0` `50` `60` `70` `80` `90` `100` | Who sees the reward |
| `share` | true or false |  | Offer a button to share the score |
| `time` | choice | `0` `30` `60` `120` `300` `600` | Time limit. The clock starts when the visitor answers the first question. A tick box lets anyone who needs more time turn it off. |
| `shuffle` | true or false |  | Mix up the order of the questions and their choices each time |
| `pick` | choice | `0` `5` `10` `15` `20` | How many questions to ask. Fill the list with more questions than you ask, and each visitor gets a different set. Choose a smaller number than you wrote. |
| `board` | true or false |  | Show a top scores board (needs your server; visitors choose a name) |
| `buttonLabel` | text |  | Button text |
| `shared` | text |  | Same name on several pages (optional). Put a poll, quiz or survey on more than one page, give each copy the same name here, and they share their answers, totals and the one vote. |

**Inside `questions`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `question` | text |  | Question |
| `type` | choice | `single` `multiple` `text` | Answered by |
| `options` | text |  | Choices. One on each line. Not needed for typed answers. |
| `correct` | text |  | The right answer. For choices, the number of the right one (or numbers, like 1,3). For typed answers, the answers you accept, separated by \|. |
| `explain` | text |  | A line shown after answering (optional) |

**Inside `tiers`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `from` | text |  | From this many percent |
| `title` | text |  | Title |
| `text` | text |  | Words |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
