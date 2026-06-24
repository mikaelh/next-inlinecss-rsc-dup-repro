# Repro: `experimental.inlineCss` duplicates the CSS bundle into every RSC/segment payload

Minimal App Router reproduction (custom minimal repro, tested on canary).

## Run
```
npm install   # next@canary
npm run build
```

## Observe (in `.next/standalone/.next/server/app`)
A single tiny static page (`a1.html`) inlines the **whole** 155 KB stylesheet, and the
same CSS is **also** serialized into the page's RSC payloads. Count occurrences of a
marker rule (`.u1000{`):

- `a1.html`: 1 `<style>` block, but the CSS chunk appears **3×** (style + flight)
- CSS present in **62** `.html`, **186** `.rsc` (of which **124** are `*.segments/*.segment.rsc`)
- `server/app` = **69 MB** for 60 pages of "tiny content"

So per prerendered page the stylesheet is stored ~3–4× (HTML `<style>` + HTML flight +
`page.rsc` + each `segment.rsc`). Build output scales with `CSS_size × pages × ~4`.

The segment-cache / client-navigation RSC payloads don't need the full stylesheet
embedded — on client nav the browser already has the styles applied.

Tested on `next@16.3.0-canary.66`, react 19.2.0, `output: "standalone"`,
`experimental.inlineCss: true`.
