# Frontier Construction Ltd. website

Landing site for Frontier Construction Ltd., custom homes, shops and commercial builds in Winkler, Manitoba.

## How it is built

- `site.config.mjs`: all copy, reviews, objections, business details and the photo list.
- `templates/builder.mjs`, `builder.css`, `builder.js`: page markup, styles and behaviour.
- `engine/`: shared animation engine (smooth scroll, reveals, footer aurora). Do not edit.
- `work/frontier/src/`: the original project photos. `photos.mjs` resizes them into the site.
- `dist/frontier/`: the finished, self-contained site. This is what Vercel serves.

## Making a change

```bash
./build.sh          # macOS only (uses sips to resize photos)
git add -A && git commit -m "Describe the change" && git push
```

Vercel redeploys automatically on every push to `main`. It does not run a build: it serves the committed `dist/frontier/` folder as-is (see `vercel.json`), so always run `./build.sh` before committing.

## Quote form

`formEndpoint` in `site.config.mjs` is empty, so the form opens an email to Jon. Set it to a webhook URL (for example a HighLevel inbound webhook) to capture leads directly.

Built on the CCC Site Kit (MIT).
