<!-- Countdown (countdown) · https://wemiller.com/tools/lightpost/docs/reference/sections/countdown/ -->

# Countdown (`countdown`)

Time left until a real date: a launch, event or deadline.

In `content/site.json`, a section is an object with `"type": "countdown"` and the settings below.

## A starting point

```json
{
  "type": "countdown",
  "access": "",
  "accessName": "",
  "heading": "Doors open *soon*",
  "text": "",
  "date": "2027-06-14 17:00",
  "zone": "",
  "done": "It’s here!",
  "buttons": []
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `text` | text |  | What happens then? |
| `date` | text |  | Date and time. Year-month-day hour:minute. |
| `zone` | choice | `""` `-10:00` `-09:00` `-08:00` `-07:00` `-06:00` `-05:00` `-04:00` `-03:00` `+00:00` `+01:00` `+02:00` `+03:00` `+05:30` `+08:00` `+09:00` `+10:00` `+12:00` | Time zone offset |
| `done` | text |  | Words shown once it has passed |
| `buttons` | list |  | Buttons. At most 5. |

**Inside `buttons`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | Button text |
| `href` | link |  | Goes to |
| `style` | choice | `primary` `secondary` `link` | Look |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
