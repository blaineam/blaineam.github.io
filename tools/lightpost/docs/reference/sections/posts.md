<!-- News and blog (posts) · https://wemiller.com/tools/lightpost/docs/reference/sections/posts/ -->

# News and blog (`posts`)

Posts with a page of their own each, a list, a feed people can follow and search.

In `content/site.json`, a section is an object with `"type": "posts"` and the settings below.

## A starting point

```json
{
  "type": "posts",
  "access": "",
  "accessName": "",
  "heading": "News",
  "intro": "",
  "layout": "cards",
  "show": "all",
  "dates": true,
  "feed": true,
  "comments": false,
  "items": [
    {
      "title": "Our first post",
      "date": "2027-01-15",
      "author": "",
      "summary": "What is new, in a sentence or two.",
      "image": "",
      "tags": "",
      "body": "Write the whole post here. **Bold**, *italic* and [links](https://example.com) work.",
      "access": "",
      "accessName": "",
      "release": "",
      "drip": "",
      "draft": false
    }
  ],
  "archiveDays": ""
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `heading` | text |  | Heading. Select a few words and press Highlight to make them stand out. |
| `intro` | text |  | Short introduction |
| `layout` | choice | `cards` `list` | Look |
| `show` | choice | `all` `3` `6` `12` | Show on this page. Every post always has its own page, and “All posts” lists them all. |
| `dates` | true or false |  | Show the date and who wrote it |
| `feed` | true or false |  | Offer a feed people can follow (RSS) |
| `comments` | true or false |  | Let signed-in members comment on each post |
| `items` | list |  | Posts |
| `archiveDays` | text |  | Posts older than this many days are for subscribers. Optional. When you publish, older posts that have no setting of their own are kept for signed-in members. |

**Inside `items`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `title` | text |  | Title |
| `date` | text |  | Date. Year-month-day. A post dated in the future stays hidden until the first time you publish on or after that day. |
| `author` | text |  | Written by |
| `summary` | text |  | Short summary (shown in the list) |
| `image` | picture id |  | Picture |
| `tags` | text |  | Tags. Separate with commas. |
| `body` | Markdown |  | The post. For a post only subscribers can finish, write a line with just [paywall]. What comes before it is the free teaser; what comes after is kept on your own server for subscribers. |
| `access` | choice | `""` `free` `members` `tier` `group` `product` | Who can read the whole post. The teaser, the title and the summary are always public. “Same as the section” follows the setting “Who can see this” on this News section. |
| `accessName` | text |  | Level, group or product name |
| `release` | text |  | Opens for subscribers on. Optional. Until this day (year-month-day) the post is closed even to subscribers. |
| `drip` | text |  | Opens this many days after someone joins. Optional, for a course: lesson 2 opens a week after the person signed up. |
| `draft` | true or false |  | Keep this as a draft (not published) |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
