<!-- Menu or price list (menu) · https://wemiller.com/tools/lightpost/docs/reference/sections/menu/ -->

# Menu or price list (`menu`)

Dishes, services and prices.

In `content/site.json`, a section is an object with `"type": "menu"` and the settings below.

## A starting point

```json
{
  "type": "menu",
  "access": "",
  "accessName": "",
  "heading": "Menu",
  "intro": "",
  "groups": [
    {
      "title": "Favourites",
      "items": [
        {
          "name": "House special",
          "price": "12",
          "description": "What is in it."
        }
      ]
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
| `groups` | list |  | Groups |
| `note` | text |  | Small print |

**Inside `groups`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `title` | text |  | Group name |
| `items` | list |  | Entries |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `name` | text |  | Name |
| `price` | text |  | Price |
| `description` | text |  | Description |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
