# ModulHouses

Static English, Dutch and French catalogue for GitHub Pages. Publish from the root of the main branch. The public URL is https://oales00-debug.github.io/modulhouses-test/.

## Editing

Use Node.js 20 or later. No packages are required. Edit the source in `_src` and commit the regenerated pages alongside it.

```sh
node _src/build.mjs
node _src/check.mjs
```

Serve the project over HTTP to preview the directory routes. The root is English. The same paths under `nl/` and `fr/` use Dutch and French. Keep the public base URL in both scripts up to date if the repository moves.

- `prices.mjs` holds starting prices in EUR. A null value shows a localized price request.
- `homes.mjs` defines the houses, specifications and copy. Image indices follow the original order of the catalogue.
- `plans.mjs` describes the seven floor plans. Original drawings and photographs are preserved in the galleries.
- `content.mjs` contains sauna details, blog metadata and two adapted articles.
- `articles.json` contains the other seven articles from the English, Dutch and French editions of the ModulHouses blog.
- `build.mjs` generates 99 static pages, localized metadata and the sitemap.
- `app.js` handles filters, gallery controls, mobile menus and article navigation. Quote links open a draft in the visitor’s email app.

## Sources

The original collection is at [ModulHouses](https://www.modulhouses.space/), with additional models in [Projects](https://www.modulhouses.space/modular-building/), [Barn 28](https://www.modulhouses.space/barn28/) and [Barn 35](https://www.modulhouses.space/barn35/). The [BarnHouse 40 presentation](https://www.modulhouses.space/modern-barnhouse-collection-mh-43bh/) distinguishes the 48 m² footprint from the 39.2 m² of rooms. See also [saunas](https://www.modulhouses.space/projects/), [Cube Retreat](https://www.modulhouses.space/saunacube/) and the [blog](https://www.modulhouses.space/blog/).

## Studio

The additional collection comes from https://oales00-debug.github.io/modulhouses-studio-preview/. The 23 model IDs in _src/studio.mjs match the original renders and floor plans in studio/. The CSS masks in studio.css isolate the house for collection cards. Product pages retain the surroundings.

The Studio calculator uses an illustrative EUR 1,400/m² and sample option prices. It never uses or changes the prices for the main catalogue. Edit rate and extras in _src/studio.mjs and regenerate. The model and selected options travel in the URL. Municipality and material preferences remain in the page until the visitor chooses to open their email application. There is no backend mail service.
