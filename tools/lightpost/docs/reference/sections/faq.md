<!-- Questions and answers (faq) · https://wemiller.com/tools/lightpost/docs/reference/sections/faq/ -->

# Questions and answers (`faq`)

Tap a question to reveal the answer.

In `content/site.json`, a section is an object with `"type": "faq"` and the settings below.

## A starting point

```json
{
  "type": "faq",
  "access": "",
  "accessName": "",
  "style": "list",
  "heading": "Good to know",
  "items": [
    {
      "question": "What do people ask you most?",
      "answer": "Answer it here."
    }
  ],
  "buttons": []
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `style` | choice | `list` `compact` | Questions look |
| `eyebrow` | text |  | Small line above the heading |
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `items` | list |  | Questions |
| `buttons` | list |  | Buttons. At most 5. |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `question` | text |  | Question |
| `answer` | Markdown |  | Answer. **bold**, *italic*, [link text](https://…), lines starting with "- " make a list. |

**Inside `buttons`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | Button text |
| `href` | link |  | Goes to |
| `style` | choice | `primary` `secondary` `link` | Look |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
