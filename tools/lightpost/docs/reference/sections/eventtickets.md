<!-- Event tickets (eventtickets) · https://wemiller.com/tools/lightpost/docs/reference/sections/eventtickets/ -->

# Event tickets (`eventtickets`)

Ticket types with limits, a code for each order and a check-in list. Needs your own Lightpost server (Grow tab).

In `content/site.json`, a section is an object with `"type": "eventtickets"` and the settings below.

## A starting point

```json
{
  "type": "eventtickets",
  "access": "",
  "accessName": "",
  "heading": "Get your *tickets*",
  "intro": "",
  "types": [
    {
      "name": "General admission",
      "price": "$20",
      "free": false,
      "limit": "100",
      "perOrder": "6",
      "payUrl": ""
    }
  ],
  "eventDate": "",
  "buttonLabel": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `types` | list |  | Ticket types. At most 20. |
| `eventDate` | text |  | Day of the event (optional). Year-month-day. People with a ticket get a reminder the day before, when your server can send email. |
| `buttonLabel` | text |  | Button text |

**Inside `types`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `name` | text |  | Name |
| `price` | text |  | Price in words |
| `free` | true or false |  | This ticket is free |
| `limit` | text |  | How many in all (optional) |
| `perOrder` | text |  | Most in one order |
| `payUrl` | link |  | Payment link (optional). Your own Stripe, PayPal or similar link. Lightpost never takes the payment: you mark each order paid in the editor. |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
