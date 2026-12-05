# Contributing

Thanks for wanting to help. This is the source for wemiller.com: a static site with no framework, plus a few small Node build scripts.

## Ways to help

- **Found a bug or have an idea?** Open an issue and tell me what you saw, what you expected, and how to reproduce it. Screenshots are welcome.
- **Want to change something?** Small fixes can go straight to a pull request. For anything bigger, please open an issue first so we can agree on the direction before you spend your time.
- **Found a security problem?** Please don't file it publicly. See [SECURITY.md](SECURITY.md).

## Working on it

Most changes are to files in `content/` (see "Editing the site" in the [README](README.md)). To preview locally:

```sh
node scripts/build-site.mjs
python3 -m http.server 8000
```

Then open http://localhost:8000. The editor has a test you can run with `node --test edit/test/coach.test.mjs`. Pushes to `main` are built and deployed automatically, so please check your change locally first. Photographs, panoramas, books and writing are not open for reuse; see [CONTENT-LICENSE.md](CONTENT-LICENSE.md). Pull requests should be to the site code, not the content.

## Pull requests

Keep each one focused on a single thing and say in the description what changed and how you checked it. Match the style of the code around your change.

## License

This project is licensed under the [GNU Affero General Public License v3.0](LICENSE). By submitting a contribution you agree that it is released under that same license. There is no separate agreement to sign.

## Be kind

Everyone here is expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md). Thank you for being part of this.
