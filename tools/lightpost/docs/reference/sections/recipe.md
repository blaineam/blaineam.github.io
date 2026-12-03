<!-- Recipe (recipe) · https://wemiller.com/tools/lightpost/docs/reference/sections/recipe/ -->

# Recipe (`recipe`)

A recipe with a photo, times, servings, ingredients, steps and notes. Visitors can scale it, switch units, cook with the screen awake, print it and save it. Search engines can show it as a rich result.

In `content/site.json`, a section is an object with `"type": "recipe"` and the settings below.

## A starting point

```json
{
  "type": "recipe",
  "access": "",
  "accessName": "",
  "heading": "Tomato *soup*",
  "image": "",
  "intro": "A thick, sweet soup that is ready in half an hour.",
  "author": "",
  "date": "",
  "prepTime": "10",
  "cookTime": "25",
  "totalTime": "",
  "servings": "4",
  "makes": "",
  "course": "Dinner",
  "cuisine": "Italian",
  "diet": "Vegetarian",
  "tags": "soup, quick",
  "story": "",
  "ingredients": "2 tbsp olive oil\n1 onion, chopped\n2 cloves garlic\n800 g canned tomatoes\n1 cup vegetable stock\nSalt and pepper",
  "steps": [
    {
      "text": "Warm the oil in a pot and cook the onion for five minutes.",
      "image": ""
    },
    {
      "text": "Add the garlic, tomatoes and stock. Simmer for twenty minutes.",
      "image": ""
    },
    {
      "text": "Blend until smooth and season to taste.",
      "image": ""
    }
  ],
  "notes": "",
  "nutrition": "",
  "scale": true,
  "units": true,
  "cook": true,
  "shopping": true,
  "favorite": true,
  "print": true,
  "feedback": false
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Recipe name |
| `image` | picture id |  | Photo of the finished dish. Shown at the top, in search results and when the page is shared. |
| `intro` | text |  | Short description |
| `author` | text |  | Who wrote it (optional) |
| `date` | text |  | Date published (optional). Year-month-day. Search engines use it, and the index shows the newest first. |
| `prepTime` | text |  | Preparation time, in minutes |
| `cookTime` | text |  | Cooking time, in minutes |
| `totalTime` | text |  | Total time, in minutes (optional). Left empty, it is the preparation and cooking time added together. |
| `servings` | text |  | How many servings. A number. Visitors can change it, and the amounts change with it. |
| `makes` | text |  | What the servings are called (optional). For example “servings”, “cookies” or “slices”. |
| `course` | text |  | Course. Used to find and group recipes. Several, separated by commas. |
| `cuisine` | text |  | Cuisine |
| `diet` | text |  | Diets it suits. Vegetarian, vegan, gluten-free, dairy-free, halal, kosher, low-fat, low-calorie and low-salt are passed on to search engines. |
| `tags` | text |  | Other tags. Several, separated by commas. |
| `story` | Markdown |  | Story before the recipe (optional). A few paragraphs, if you like. “Jump to recipe” skips past them. |
| `ingredients` | text |  | Ingredients. One on each line, with the amount first (1 1/2 cups, 200 g, 2-3 cloves). A line starting with # is a group heading, like “# For the sauce”. Amounts and units are what the servings box and the unit switch change. |
| `steps` | list |  | Steps. Numbered for you. Or paste a whole recipe into “Paste a recipe” above. At most 60. |
| `notes` | Markdown |  | Notes and tips (optional). **bold**, *italic*, [link text](https://…), lines starting with "- " make a list. |
| `nutrition` | text |  | Nutrition (optional). One on each line, a name and an amount (“Fat: 9 g”). Calories, fat, saturated fat, carbohydrates, sugar, fibre, protein, sodium and cholesterol also go to search engines. Per serving. |
| `scale` | true or false |  | Let visitors change the number of servings |
| `units` | true or false |  | Let visitors switch between US and metric amounts |
| `cook` | true or false |  | Offer cook mode (large text, tick things off, screen stays awake) |
| `shopping` | true or false |  | Let visitors add it to a shopping list |
| `favorite` | true or false |  | Let visitors save it as a favourite on their device |
| `print` | true or false |  | Show a print button |
| `feedback` | true or false |  | Ask visitors to rate it and leave a comment (needs your own Lightpost server, Grow tab) |

**Inside `steps`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `text` | text |  | What to do |
| `image` | picture id |  | A photo of this step (optional) |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
