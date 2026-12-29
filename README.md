# Loopmoji site

The marketing site for the Loopmoji emoji pattern maker. Built by GitHub Pages with Jekyll, at
https://loopmoji.com. The domain is at GoDaddy; `CNAME` tells GitHub Pages about it.

- `index.html`: the home page. `js/patterns.js` is the demo: the pattern you can drag, and every
  other drawing on the page. It is plain JavaScript, with no Flutter.
- `js/why.js`: the "Tap any emoji" demo, which works out one emoji step by step.
- `app/`: a web build of the Flutter app, full screen on its own page. The home page only links to it, so
  nothing in it downloads until someone opens it.
- `_data/downloads.yml`: the text for each download. The links are in `_config.yml`. They go to the latest release
  of this repository, which `tool/release.ps1` in the app's folder makes.

## Preview

    bundle exec jekyll serve

Then open http://127.0.0.1:4000/

## Update the full app

In the app's folder, from PowerShell (Git Bash changes the base path):

    flutter build web --release --base-href /app/

Copy `build/web` over `app/`, leaving out `canvaskit` (the app gets it from Google's servers) and
`flutter.js.map`.
