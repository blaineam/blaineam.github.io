<!-- Member account (account) · https://wemiller.com/tools/lightpost/docs/reference/sections/account/ -->

# Member account (`account`)

Visitors sign up and sign in, see their details, orders and subscription. Needs your own Lightpost server (Grow tab).

In `content/site.json`, a section is an object with `"type": "account"` and the settings below.

## A starting point

```json
{
  "type": "account",
  "access": "",
  "accessName": "",
  "heading": "Your *account*",
  "intro": "",
  "password": true,
  "orders": true,
  "subscriptions": true,
  "gifts": true,
  "feed": false,
  "profile": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `password` | true or false |  | Let people also sign in with a password |
| `orders` | true or false |  | Show their orders and downloads |
| `subscriptions` | true or false |  | Show their subscriptions |
| `gifts` | true or false |  | Let people enter a gift code |
| `feed` | true or false |  | Offer a private feed of the posts they may read |
| `profile` | text |  | Extra details to ask for (one per line). People can fill these in on their account page. |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
