<!-- Moving word band (ribbon) · https://wemiller.com/tools/lightpost/docs/reference/sections/ribbon/ -->

# Moving word band (`ribbon`)

A big strip of words that glides as visitors scroll.

In `content/site.json`, a section is an object with `"type": "ribbon"` and the settings below.

## A starting point

```json
{
  "type": "ribbon",
  "access": "",
  "accessName": "",
  "items": [
    {
      "text": "Made with care"
    },
    {
      "text": "Open daily"
    },
    {
      "text": "Come say hello"
    }
  ],
  "size": "large"
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `items` | list |  | Words |
| `size` | choice | `large` `medium` | Size |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `text` | text |  | Word or short phrase |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
