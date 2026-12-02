<!-- Languages · https://wemiller.com/tools/pathlight/docs/reference/languages/ -->

# Languages

The editor, and the small pieces of wording Pathlight puts on a published site (search, buttons, greetings), are available in:

| Code | Language |
|---|---|
| `en` | English |
| `zh-Hans` | 简体中文 |
| `ja` | 日本語 |
| `de` | Deutsch |
| `fr` | Français |
| `es` | Español |
| `ko` | 한국어 |
| `pt-BR` | Português (Brasil) |
| `it` | Italiano |

Sites can also be published in 28 more languages, including right to left ones (Arabic, Hebrew, Persian, Urdu): set the site's language in `meta.language`, and add more with [more than one language](https://wemiller.com/tools/pathlight/docs/build/more-than-one-language.md). Your own words are yours to write in any language; Pathlight does not translate them. To correct or add a translation, edit `translations/<code>.json` and run `node scripts/build-locales.mjs`.
