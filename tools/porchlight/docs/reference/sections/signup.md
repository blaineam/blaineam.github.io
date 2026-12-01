<!-- Email sign-up (signup) · https://wemiller.com/tools/porchlight/docs/reference/sections/signup/ -->

# Email sign-up (`signup`)

Grow a mailing list or give away a free download.

In `content/site.json`, a section is an object with `"type": "signup"` and the settings below.

## A starting point

```json
{
  "type": "signup",
  "heading": "Get the *good stuff* first",
  "text": "Occasional news and offers, straight to your inbox.",
  "benefits": "",
  "image": "",
  "formAction": "",
  "emailField": "",
  "askName": false,
  "nameField": "",
  "buttonLabel": "",
  "consent": "Yes, email me news. I can unsubscribe at any time.",
  "fineprint": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `eyebrow` | text |  | Small line above the heading |
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `text` | text |  | Why should someone sign up? |
| `benefits` | text |  | What they get (one per line) |
| `image` | picture id |  | Picture (optional) |
| `formAction` | link |  | Your mailing service’s form address. From Buttondown, Mailchimp, Kit, MailerLite and others. See the guide “Funnels and email lists”. |
| `emailField` | text |  | Email field name. Your service’s guide says what it is. Mailchimp uses EMAIL. |
| `askName` | true or false |  | Also ask for a first name |
| `nameField` | text |  | Name field name |
| `buttonLabel` | text |  | Button text |
| `consent` | text |  | Permission sentence people must tick |
| `fineprint` | text |  | Reassurance under the button |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/porchlight/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/porchlight/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/porchlight/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/porchlight/docs/reference/styles.md)
