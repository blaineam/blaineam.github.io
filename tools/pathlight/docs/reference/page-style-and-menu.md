<!-- A page’s own style and menu · https://wemiller.com/tools/porchlight/docs/reference/page-style-and-menu/ -->

# A page's own style and menu

Most sites use one style throughout. A page can break away: a product page, a landing page for a campaign, a private page.

## `look`

`look` is `null` (follow the site) or an object that overrides some of the site's `design`:

```json
"look": { "theme": "midnight--ink", "mode": "dark", "corners": "round" }
```

It takes `theme`, `layout`, `mode`, `fonts`, `corners`, `buttons`, `motion`, `eyebrow`, `type`, `titles`, `light` and `colors`, with the same choices as [styles](https://wemiller.com/tools/porchlight/docs/reference/styles.md).

## `menu`

`menu` is `null` (use the site's header and footer) or an object:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `name` | text |  | Name shown at the top of this page |
| `logo` | picture id |  | Small icon beside it |
| `links` | list |  | Menu links. At most 8. |
| `ctaLabel` | text |  | Button text |
| `ctaHref` | link |  | Button goes to |
| `tools` | true or false |  | Show the site’s search and light/dark switch |
| `floatLabel` | text |  | Floating button text (optional) |
| `floatHref` | link |  | Floating button goes to |
| `floatStyle` | choice | `primary` `soft` | Floating button look |
| `footerText` | text |  | Footer line on this page |
| `footerLinks` | list |  | Footer links on this page. At most 40. |

**Inside `links`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | Words |
| `href` | link |  | Goes to |

**Inside `footerLinks`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | Words |
| `href` | link |  | Goes to |

Visitors always keep a way back to the home page. Password-protected pages may have their own look but not their own menu, because a menu would give away what the page contains.

In the editor: open a page, then **This page's own style** and **This page's own menu and footer**.
