# Loopmoji site

The marketing site for the Loopmoji emoji pattern maker. Built by GitHub Pages with Jekyll.

- `index.html`: the home page. `js/patterns.js` draws the examples.
- `_data/downloads.yml`: the text for each download. The links are in `_config.yml`.
- `app/`: a web build of the Flutter app, loaded when a visitor presses "Start the app".

## Preview

    bundle exec jekyll serve

Then open http://127.0.0.1:4000/loopmoji-site/

## Update the demo

In the app's folder:

    flutter build web --release --base-href /loopmoji-site/app/

Copy `build/web` over `app/`, leaving out `canvaskit` (the app gets it from Google's servers) and
`flutter.js.map`. If the site moves to its own domain, change `baseurl` in `_config.yml` and
build with the matching `--base-href`.
