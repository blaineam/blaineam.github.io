<!-- Calculator (calculator) · https://wemiller.com/tools/lightpost/docs/reference/sections/calculator/ -->

# Calculator (`calculator`)

Visitors type numbers and see answers from your own formulas. No code, and no server needed.

In `content/site.json`, a section is an object with `"type": "calculator"` and the settings below.

## A starting point

```json
{
  "type": "calculator",
  "access": "",
  "accessName": "",
  "heading": "Work out your *price*",
  "intro": "",
  "inputs": [
    {
      "key": "hours",
      "label": "Hours",
      "kind": "number",
      "value": "2",
      "min": "1",
      "max": "40",
      "step": "1",
      "unit": "hours",
      "options": ""
    }
  ],
  "outputs": [
    {
      "key": "total",
      "label": "Estimated cost",
      "formula": "hours * 25",
      "format": "money",
      "decimals": "2"
    }
  ],
  "currency": "USD",
  "note": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `inputs` | list |  | What visitors enter. At most 12. |
| `outputs` | list |  | What visitors see. At most 8. |
| `currency` | text |  | Money currency code. Three letters, like USD, EUR or GBP. |
| `note` | text |  | Small print (optional) |

**Inside `inputs`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `key` | text |  | Short name. Letters and numbers only. Use it in the formulas. |
| `label` | text |  | Label |
| `kind` | choice | `number` `choice` | Looks like |
| `value` | text |  | Starting value |
| `min` | text |  | Smallest allowed |
| `max` | text |  | Largest allowed |
| `step` | text |  | Steps of |
| `unit` | text |  | Unit shown after it (optional) |
| `options` | text |  | Choices. For a list of choices: a name, then =, then its value. |

**Inside `outputs`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `key` | text |  | Short name (optional). Later answers can use it in their formulas. |
| `label` | text |  | Label |
| `formula` | text |  | Formula. Use the short names, numbers, + - * / ^ and ( ). Also min, max, round, floor, ceil, abs, sqrt, pow and if(test, then, else). |
| `format` | choice | `number` `money` `percent` | Shown as |
| `decimals` | choice | `""` `0` `1` `2` `3` | Decimal places |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
