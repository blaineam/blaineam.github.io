<!-- Locked download (unlock) · https://wemiller.com/tools/lightpost/docs/reference/sections/unlock/ -->

# Locked download (`unlock`)

Sell a file. Only people with a key or code can open it.

In `content/site.json`, a section is an object with `"type": "unlock"` and the settings below.

## A starting point

```json
{
  "type": "unlock",
  "access": "",
  "accessName": "",
  "heading": "Your *download*",
  "text": "Describe what is inside.",
  "good": "",
  "image": "",
  "price": "",
  "buyUrl": "",
  "buttonLabel": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `text` | text |  | What buyers get |
| `good` | locked download |  | The file to protect |
| `image` | picture id |  | Cover picture |
| `price` | text |  | Price |
| `buyUrl` | payment link |  | Payment link. Stripe or PayPal. After payment, send buyers to your unlock link. |
| `buttonLabel` | text |  | Buy button text |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
