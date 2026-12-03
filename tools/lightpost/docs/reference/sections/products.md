<!-- Shop (products) · https://wemiller.com/tools/lightpost/docs/reference/sections/products/ -->

# Shop (`products`)

Products with Stripe or PayPal buy buttons.

In `content/site.json`, a section is an object with `"type": "products"` and the settings below.

## A starting point

```json
{
  "type": "products",
  "access": "",
  "accessName": "",
  "heading": "Shop",
  "intro": "",
  "columns": "3",
  "filters": false,
  "detailPages": false,
  "items": [
    {
      "name": "Sample product",
      "price": "18.00",
      "category": "",
      "description": "What it is and why it is lovely.",
      "details": "",
      "image": "",
      "photos": [],
      "url": "",
      "buttonLabel": "",
      "options": [],
      "badge": "",
      "soldOut": false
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
| `columns` | choice | `3` `2` `4` | Columns on wide screens |
| `filters` | true or false |  | Let shoppers search and filter by category |
| `detailPages` | true or false |  | Give each product its own page |
| `items` | list |  | Products |
| `note` | text |  | Small print |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `name` | text |  | Name |
| `price` | text |  | Price. Numbers only get your currency symbol. You can also write “From $20”. |
| `category` | text |  | Category |
| `description` | text |  | Short description |
| `details` | Markdown |  | Full details (shown on the product’s own page). **bold**, *italic*, [link text](https://…), lines starting with "- " make a list. |
| `image` | picture id |  | Photo |
| `photos` | list |  | More photos. At most 20. |
| `url` | payment link |  | Payment link. Paste a Stripe Payment Link or a PayPal link. Never paste a secret key. |
| `buttonLabel` | text |  | Button text |
| `options` | list |  | Choices with their own payment link |
| `badge` | text |  | Badge |
| `soldOut` | true or false |  | Sold out |

**Inside `photos`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `image` | picture id |  | Photo |

**Inside `options`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | Choice (for example “Large”) |
| `url` | payment link |  | Payment link |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
