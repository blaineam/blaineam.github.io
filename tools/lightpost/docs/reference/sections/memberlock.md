<!-- Members-only section (memberlock) · https://wemiller.com/tools/lightpost/docs/reference/sections/memberlock/ -->

# Members-only section (`memberlock`)

Stands in for words and files kept on your own server.

In `content/site.json`, a section is an object with `"type": "memberlock"` and the settings below.

## A starting point

```json
{
  "type": "memberlock",
  "access": "",
  "accessName": "",
  "label": "Members only",
  "scope": "section",
  "frames": "",
  "forms": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | What is here |
| `scope` | text |  | Section or page |
| `frames` | text |  | Sites it shows |
| `forms` | text |  | Sites it posts to |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
