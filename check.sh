#!/bin/sh
set -eu
for file in dist/*.js; do node --check "$file"; done
for suite in verify.cjs council-test.cjs nations-test.cjs science-test.cjs cinema-test.cjs; do
 cat dist/stories.js dist/flight.js dist/science.js dist/nations.js dist/world.js dist/council.js "$suite" | node
done
cat dist/stories.js dist/flight.js dist/science.js dist/nations.js dist/world.js dist/council.js dist/cinema.js finale-test.cjs | node
(echo 'const matchMedia=()=>({}),customElements={define(){}},HTMLElement=class{};'; cat dist/stories.js dist/motion.js motion-test.cjs) | node
cat dist/stories.js dist/flight.js dist/science.js dist/nations.js dist/world.js dist/council.js dist/timeline.js dist/arcade.js timeline-test.cjs | node
cat dist/stories.js dist/flight.js dist/science.js dist/nations.js dist/world.js dist/council.js dist/timeline.js dist/futures.js future-test.cjs | node
(echo "const location={search:'?bay=1012340120453'};"; cat dist/stories.js dist/flight.js dist/science.js dist/nations.js dist/world.js dist/council.js bay-test.cjs) | node
node studio-test.cjs
