# Civilisation 3000

[Vision, roadmap and contributor guide](docs/arcade/README.md)

A Tomorrow Gazette game. Lead humanity through twenty Council votes from 2000 to 3000. This snapshot includes V7, the living Earth timeline, illustrated dispatches and orbital trade.

## Run locally

From the repository root, run `python3 -m http.server 8000 --directory dist --bind 127.0.0.1` and open [the game](http://127.0.0.1:8000/). The dist folder can also be served from a static web host.

## Development

Edit shell.html and the separate CSS and JavaScript files in dist. Run `node bundle.cjs` to regenerate dist/index.html and `sh check.sh` to run the simulation and regression suites. Use Node.js 22 or newer. No npm packages are required.

The originals directory holds the source artwork. To regenerate the image tiles and embedded backups, use `sh package-art.sh` with ImageMagick, GNU sed and GNU coreutils on Linux before rebuilding.
