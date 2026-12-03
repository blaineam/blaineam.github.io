<!-- Events (events) · https://wemiller.com/tools/lightpost/docs/reference/sections/events/ -->

# Events (`events`)

Dates, times and places, each with an Add to calendar file.

In `content/site.json`, a section is an object with `"type": "events"` and the settings below.

## A starting point

```json
{
  "type": "events",
  "access": "",
  "accessName": "",
  "heading": "Coming *up*",
  "intro": "",
  "items": [
    {
      "title": "Open evening",
      "date": "2030-06-14",
      "time": "17:30",
      "endTime": "20:00",
      "repeat": "",
      "until": "",
      "place": "The Old Mill",
      "address": "1 Mill Lane",
      "text": "Come and say hello.",
      "href": ""
    }
  ],
  "calendar": true,
  "showPast": false
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `items` | list |  | Events. At most 60. |
| `calendar` | true or false |  | Offer an Add to calendar file |
| `showPast` | true or false |  | Keep events that are over |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `title` | text |  | Name |
| `date` | text |  | Date. Year-month-day. Events with no readable date are left out. |
| `time` | text |  | Starts at (optional) |
| `endTime` | text |  | Ends at (optional) |
| `repeat` | choice | `""` `weekly` `biweekly` `monthly` | Repeats |
| `until` | text |  | Stop repeating after (optional). Year-month-day. Leave empty to keep going. |
| `place` | text |  | Place |
| `address` | text |  | Address (optional) |
| `text` | text |  | About it |
| `href` | link |  | More information (optional) |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
