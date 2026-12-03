<!-- RSVP (rsvp) · https://wemiller.com/tools/lightpost/docs/reference/sections/rsvp/ -->

# RSVP (`rsvp`)

Guests say yes, no or maybe, with the number coming and their meals. Needs your own Lightpost server (Grow tab).

In `content/site.json`, a section is an object with `"type": "rsvp"` and the settings below.

## A starting point

```json
{
  "type": "rsvp",
  "access": "",
  "accessName": "",
  "heading": "Will you *come?*",
  "intro": "Please let us know by the date below.",
  "maxGuests": "2",
  "capacity": "",
  "deadline": "",
  "eventDate": "",
  "meals": "Chicken\nFish\nVegetarian",
  "buttonLabel": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `maxGuests` | choice | `1` `2` `3` `4` `6` `10` | Most people in one answer. Counting the guest. More than one lets them add the names of the people coming with them. |
| `capacity` | text |  | Most people in all (optional). When this many are coming, new yeses are turned away. Leave empty for no limit. |
| `deadline` | text |  | Answer by (optional). Year-month-day. After this day the form closes. |
| `eventDate` | text |  | Day of the event (optional). Year-month-day. Guests who said yes get a reminder the day before, when your server can send email. |
| `meals` | text |  | Meal choices (optional). One per line. Each person picks one. |
| `buttonLabel` | text |  | Button text |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
