<!-- Contact (contact) · https://wemiller.com/tools/lightpost/docs/reference/sections/contact/ -->

# Contact (`contact`)

How to reach you, opening hours and a form.

In `content/site.json`, a section is an object with `"type": "contact"` and the settings below.

## A starting point

```json
{
  "type": "contact",
  "anchor": "contact",
  "access": "",
  "accessName": "",
  "heading": "Get in touch",
  "text": "We would love to hear from you.",
  "layout": "split",
  "email": "",
  "phone": "",
  "address": "",
  "mapLink": "",
  "hours": [],
  "mapPosition": "",
  "mailForm": true,
  "formAction": "",
  "useEdge": false,
  "formButton": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `text` | text |  | Short invitation |
| `layout` | choice | `split` `center` `buttons` | Layout |
| `email` | text |  | Email address |
| `phone` | text |  | Phone number |
| `address` | text |  | Street address |
| `mapLink` | link |  | Map link. Paste a share link from your favourite map. Left empty, we make one from the address. |
| `hours` | list |  | Opening hours |
| `mapPosition` | text |  | Map position (optional). Shows a map on the page. Right-click your place in any map and copy the two numbers. |
| `mailForm` | true or false |  | Add a form that opens the visitor’s email app |
| `formAction` | link |  | Form service address (optional). Static sites cannot receive form messages on their own. See the guide “Contact forms”. |
| `useEdge` | true or false |  | Receive messages on my own Lightpost server. Set up in the Grow tab under “Forms, sign-ups and visit counts”. Messages are kept in your own Cloudflare account. |
| `formButton` | text |  | Send button text |

**Inside `hours`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `days` | text |  | Days |
| `times` | text |  | Times |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
