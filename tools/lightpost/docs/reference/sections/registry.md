<!-- Gift registry (registry) · https://wemiller.com/tools/lightpost/docs/reference/sections/registry/ -->

# Gift registry (`registry`)

A wish list where guests mark a gift as reserved or bought, so nobody buys it twice. Needs your own Lightpost server (Grow tab).

In `content/site.json`, a section is an object with `"type": "registry"` and the settings below.

## A starting point

```json
{
  "type": "registry",
  "access": "",
  "accessName": "",
  "heading": "Our *gift list*",
  "intro": "",
  "items": [
    {
      "name": "Casserole dish",
      "url": "",
      "price": "$60",
      "wanted": "1",
      "group": false
    }
  ]
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `items` | list |  | Gifts. At most 200. |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `name` | text |  | Name |
| `url` | link |  | Where to buy it (optional) |
| `price` | text |  | Price in words (optional) |
| `wanted` | text |  | How many you would like |
| `group` | true or false |  | Group gift: several people chip in |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
