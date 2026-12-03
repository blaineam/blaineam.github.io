<!-- Call to action (cta) · https://wemiller.com/tools/lightpost/docs/reference/sections/cta/ -->

# Call to action (`cta`)

A bold nudge to do one thing.

In `content/site.json`, a section is an object with `"type": "cta"` and the settings below.

## A starting point

```json
{
  "type": "cta",
  "tone": "brand",
  "access": "",
  "accessName": "",
  "icon": "",
  "heading": "Ready when you are",
  "text": "One sentence of encouragement.",
  "buttons": [
    {
      "label": "Contact us",
      "href": "#contact",
      "style": "primary"
    }
  ],
  "social": false,
  "copyLabel": "",
  "copyNote": "",
  "copyText": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `icon` | picture id |  | Icon above the heading |
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `text` | text |  | Supporting sentence |
| `buttons` | list |  | Buttons. At most 5. |
| `social` | true or false |  | Show your social links here |
| `copyLabel` | text |  | Copy box: title (optional) |
| `copyNote` | text |  | Copy box: a line under the title (optional) |
| `copyText` | text |  | Copy box: what gets copied |

**Inside `buttons`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | Button text |
| `href` | link |  | Goes to |
| `style` | choice | `primary` `secondary` `link` | Look |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
