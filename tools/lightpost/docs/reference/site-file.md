<!-- The site file · https://wemiller.com/tools/lightpost/docs/reference/site-file/ -->

# The site file

A Lightpost site is one file, `content/site.json`, and the pictures in `content/media/`. The editor writes it; you can also write it by hand or have an AI assistant write it. `node scripts/ai.mjs check` tells you about any setting Lightpost would ignore.

```json
{
  "version": 1,
  "meta":   { "name", "description", "language" (like "en" or "es"), "url", "socialImage" (picture id), "businessType" ("", "LocalBusiness", "Restaurant", "Organization", "Person") },
  "brand":  { "logo" (picture id), "showName", "colors": { "primary", "accent", "background" } (each "#rrggbb" or "") },
  "design": { "theme" (style id), "layout" (see Layout parts), "mode" ("", "light", "dark", "auto"), "fonts", "corners" ("", "sharp", "soft", "round"),
              "buttons" ("", "solid", "outline", "soft"), "buttonSize" ("", "compact"), "social" ("", "round", "filled", "plain"), "motion" ("", "none", "subtle", "lively"), "eyebrow", "type", "titles" ("", "accent"), "light" ("", "none") },
  "header": { "style" ("", "bar", "pill", "centered", "clear", "none"), "sticky", "themeSwitch" (a light/dark switch for visitors), "search" (a search box), "searchPill" (show the word Search and a / shortcut), "ctaLabel", "ctaHref" },
  "footer": { "text", "showCredit", "showSocial", "links": [{ "label", "href" }] },
  "social": [{ "url" }],
  "languages": ["es", "fr"] (extra languages, from the list in the Languages page; the site's own language is meta.language),
  "languageAuto": "ask" (what to do when a visitor's device asks for another language you offer: "ask" shows a small notice, "switch" goes there on a first visit, "off"),
  "drafts": { "es": ["<key>"] } (translations that are machine drafts nobody has reviewed),
  "translations": { "es": { "<section id>.heading": "text", "<section id>.items.0.title": "text", "page.<page id>.title": "text", "site.footer.text": "text" } },
  "menu":   { "items": [] } (the main menu: plain links, dropdowns and mega menus; see Main menu below; empty means your pages),
  "banner": { "text", "href" },
  "actionBar": { "text", "label", "href" },
  "commerce": { "currency" (like "USD") },
  "publish": { "domain", "searchEngines", "includeStudio" },
  "cheer":  { "mode" ("off", "schedule", "on"), "now", "lights", "falling", "greet", "items": [{ "id", "from", "to", "greeting", "effect" }] },
  "pages":  [{ "id", "title", "slug", "seoTitle", "description", "inNav", "unlisted", "focus", "noCheer", "look", "menu", "sections": [] }],
  "media":  { "<id>": { "kind", "name", "alt", "decorative", "width", "height", "files": [{ "path", "width", "type" }] } }
}
```

The first page is the home page. Leave a setting out to use its default.

`start` also writes many empty or default settings, such as `analytics`; leave
any you do not need as they are. Keep `guide`: it records the sample sentences,
so that `check` can tell which ones are still on the site.

`publish.includeStudio` (on by default) publishes the editor at `/studio/` too,
so the owner can edit from any device. It holds none of their private data.
Colours are adjusted where needed so text always stays readable.

## A small complete example

```json
{
  "version": 1,
  "meta": { "name": "Juniper Studio", "description": "Small-batch pottery made by hand.", "language": "en" },
  "design": { "theme": "hearth--sage", "type": "calm" },
  "pages": [
    {
      "id": "home",
      "title": "Home",
      "sections": [
        { "type": "hero", "layout": "center", "heading": "Pots made *slowly*", "text": "New pieces on the first Friday of the month.", "buttons": [{ "label": "Say hello", "href": "#contact", "style": "primary" }] },
        { "type": "contact", "anchor": "contact", "heading": "Say *hello*", "email": "studio@juniper.example" }
      ]
    }
  ]
}
```

Next: [sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md), [styles](https://wemiller.com/tools/lightpost/docs/reference/styles.md), [layout parts](https://wemiller.com/tools/lightpost/docs/reference/layouts.md).
