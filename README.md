# Civilisation 3000

A Tomorrow Gazette game. Lead humanity through twenty Council votes from 2000 to 3000. This snapshot includes V7, the living Earth timeline, illustrated dispatches and orbital trade.

## Run locally

From the repository root, run `python3 -m http.server 8000 --directory dist --bind 127.0.0.1` and open [the game](http://127.0.0.1:8000/). The dist folder can also be served from a static web host.

## Development

Edit shell.html and the separate CSS and JavaScript files in dist. Run `node bundle.cjs` to regenerate dist/index.html and `sh check.sh` to run the simulation and regression suites. Use Node.js 22 or newer. No npm packages are required.

The originals directory holds the source artwork. To regenerate the image tiles and embedded backups, use `sh package-art.sh` with ImageMagick, GNU sed and GNU coreutils on Linux before rebuilding.

### The lunch tin · Bay 7 broadcasts

Vera and D.O.T. follow the Ndlovu family from a 2058 recording to the 3000 finale. Plot 1, the Council outcome and historical biosphere and welfare values shape their dialogue. The archive reconstructs scenes from the current timeline without writing new save data. Keep the studio component in sync with tg-arcade/dist/sustaincity/studio.js. Rebuild with `node bundle.cjs` and test with `bash check.sh`.
Studio portraits are local copies of Tomorrow Gazette Archive’s telegraph desk WebPs, 480px, commit 26e9090d6a5e93616c08610aeba95b88b8e9763e.

### Studio playback
Listen uses local English speech synthesis on demand. The voices depend on the device. Manual captions always work. Ask D.O.T. opens a contextual sidebar in the dialogue and preserves the line you were on. The listening portraits use the 480px vera-portrait and dot-portrait files from the same public archive. Keep the common GazetteStudio class in sync across both games.

### Rocket Post · Gazette radio

The studio's original voices button opens a captioned mini-game. The device reader is separate and reads dynamic story text. Nine local 24 kHz mono WAV excerpts from the Gazette’s Episode 3 TV review mix (Mail by Missile) include Vera and D.O.T.’s approved character voices. Music includes “Waunobe March” by Kevin MacLeod (https://incompetech.com/), edited, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Keep credits with the game. The time-travel story is fictional. Launches have no timer, no account and no effect on the parent save. Keep RocketPost in sync across both studio scripts.
