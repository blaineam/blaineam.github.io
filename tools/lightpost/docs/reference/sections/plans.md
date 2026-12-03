<!-- Packages and pricing (plans) · https://wemiller.com/tools/lightpost/docs/reference/sections/plans/ -->

# Packages and pricing (`plans`)

Compare offers side by side, each with a button.

In `content/site.json`, a section is an object with `"type": "plans"` and the settings below.

## A starting point

```json
{
  "type": "plans",
  "access": "",
  "accessName": "",
  "heading": "Choose your *package*",
  "intro": "",
  "style": "cards",
  "columns": "3",
  "items": [
    {
      "name": "Starter",
      "price": "49",
      "period": "",
      "description": "",
      "features": "One thing\nAnother thing",
      "buttonLabel": "Choose Starter",
      "href": "#contact",
      "highlight": false,
      "badge": ""
    },
    {
      "name": "Complete",
      "price": "99",
      "period": "",
      "description": "",
      "features": "Everything in Starter\nSomething extra\nPriority replies",
      "buttonLabel": "Choose Complete",
      "href": "#contact",
      "highlight": true,
      "badge": "Most popular"
    },
    {
      "name": "Custom",
      "price": "Let’s talk",
      "period": "",
      "description": "",
      "features": "Built around you",
      "buttonLabel": "Ask us",
      "href": "#contact",
      "highlight": false,
      "badge": ""
    }
  ],
  "note": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `style` | choice | `cards` `rows` | Layout |
| `columns` | choice | `3` `2` `4` | Columns on wide screens |
| `items` | list |  | Packages. At most 6. |
| `note` | text |  | Small print |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `name` | text |  | Name |
| `price` | text |  | Price |
| `period` | text |  | Per what? |
| `description` | text |  | Who it is for |
| `features` | text |  | What is included (one per line) |
| `buttonLabel` | text |  | Button text |
| `href` | link |  | Button goes to. A payment link, booking page or contact link. |
| `highlight` | true or false |  | Mark as the recommended choice |
| `badge` | text |  | Badge |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
