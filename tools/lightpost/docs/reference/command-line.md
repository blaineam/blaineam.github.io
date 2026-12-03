<!-- Command line · https://wemiller.com/tools/lightpost/docs/reference/command-line/ -->

# Command line

Needs only Node.js 20 or newer. Nothing to install.

| Command | What it does |
|---|---|
| `node scripts/ai.mjs goals` | Lists goals and the sample site designs for each. |
| `node scripts/ai.mjs start --goal ID --design ID --name "Name"` | Writes a complete sample site in `content/`. |
| `node scripts/ai.mjs start --starter ID --name "Name"` | Starts from a plainer starter. |
| `node scripts/ai.mjs photo PATH --id ID --alt "What it shows"` | Adds a picture and removes its hidden location and camera details. |
| `node scripts/ai.mjs styles [words]` | Searches the [style library](https://wemiller.com/tools/lightpost/docs/reference/styles.md). |
| `node scripts/ai.mjs reference` | Prints every section and setting. |
| `node scripts/ai.mjs translate CODE` | Lists the texts a language still needs, as JSON. With `--apply FILE`, adds translations from a file, marked as drafts. See [more than one language](https://wemiller.com/tools/lightpost/docs/build/more-than-one-language.md). |
| `node scripts/ai.mjs check` | Finds mistakes before you build. |
| `node scripts/ai.mjs tidy` | Deletes pictures nothing uses. |
| `npm run build` | Writes the website to `dist/`. |
| `npm start` | Builds, serves, watches and opens the editor. |
| `node scripts/docs.mjs` | Builds this documentation site. |

`start` will not replace real work unless you add `--force`.

## check

`check` lists **errors**, which you must fix, and **warnings**, which you should fix or knowingly keep. It catches settings Lightpost would silently ignore, so run it after every edit. `npm run build` still succeeds when content has mistakes, so `check` is the gate before publishing.

## photo

`photo` copies a JPEG, PNG or WebP into `content/media/`, reads its size, and cuts out the hidden details cameras add (place, time, device). Do not copy picture files in by hand.

## Environment

- `E2E_PORT`: the port the test server uses (tests only). Unset, it is 4188 on CI and a port between 4200 and 4899 worked out from the folder's path elsewhere, so checkouts side by side do not collide.
- The editor stores nothing on a server. Work is saved in the browser, or in your repository when you connect GitHub.
