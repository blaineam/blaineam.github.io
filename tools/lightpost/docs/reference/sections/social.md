<!-- Social profiles (social) · https://wemiller.com/tools/lightpost/docs/reference/sections/social/ -->

# Social profiles (`social`)

Icons that link to your profiles, chosen for you from each address.

In `content/site.json`, a section is an object with `"type": "social"` and the settings below.

## A starting point

```json
{
  "type": "social",
  "access": "",
  "accessName": "",
  "heading": "Find me *online*",
  "intro": "",
  "style": "row",
  "items": [
    {
      "url": "https://www.instagram.com/",
      "name": ""
    },
    {
      "url": "https://www.youtube.com/",
      "name": ""
    }
  ]
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `style` | choice | `row` `cards` | Layout |
| `items` | list |  | Profiles. At most 16. |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `url` | link |  | Profile link. Instagram, YouTube, Bluesky, Mastodon, LinkedIn and many more. The icon is chosen for you. |
| `name` | text |  | Name shown (optional) |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
