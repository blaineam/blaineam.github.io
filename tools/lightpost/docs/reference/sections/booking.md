<!-- Booking (booking) · https://wemiller.com/tools/lightpost/docs/reference/sections/booking/ -->

# Booking (`booking`)

Visitors pick a free time for an appointment or a room. Needs your own Lightpost server (Grow tab).

In `content/site.json`, a section is an object with `"type": "booking"` and the settings below.

## A starting point

```json
{
  "type": "booking",
  "access": "",
  "accessName": "",
  "heading": "Book a *time*",
  "intro": "Pick a day, then a time that suits you.",
  "zone": "America/New_York",
  "slot": "30",
  "hours": "Mon-Fri 9:00-12:00, 13:00-17:00",
  "closed": "",
  "rooms": "",
  "capacity": "1",
  "lead": "2",
  "ahead": "60",
  "buttonLabel": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `zone` | text |  | Your time zone. The place name from the list of time zones, such as Europe/Paris or Asia/Tokyo. Times are shown as they are on your clock. |
| `slot` | choice | `15` `20` `30` `45` `60` `90` `120` `240` | Length of each time |
| `hours` | text |  | Opening hours. One line for each group of days, with the days written in English: Mon, Tue, Wed, Thu, Fri, Sat, Sun. |
| `closed` | text |  | Days off (optional). Dates as year-month-day, one per line. |
| `rooms` | text |  | Rooms or people (optional). Leave empty for a single calendar. Each line can be booked on its own. |
| `capacity` | choice | `1` `2` `3` `5` `10` | Bookings at the same time |
| `lead` | choice | `2` `0` `1` `4` `12` `24` `48` | Notice needed |
| `ahead` | choice | `60` `14` `30` `90` `180` `365` | How far ahead people can book |
| `buttonLabel` | text |  | Button text |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
