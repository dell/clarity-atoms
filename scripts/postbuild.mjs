// Post-build step for the publishable library.
//
// The TypeScript build emits ES modules into dist/lib. Node and strict
// type-resolution tools (e.g. @arethetypeswrong/cli) need the emitted `.js`
// files to be explicitly marked as ESM. We cannot set `"type": "module"` in
// the repo-root package.json because the dev tooling (webpack.config.js,
// .babelrc.js, webpack.helper.js) uses CommonJS `module.exports` and would
// break. Instead we drop a minimal package.json next to the built output so
// the ESM marker applies only to the published bundle.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const target = resolve(here, '../dist/lib/package.json');

writeFileSync(target, JSON.stringify({ type: 'module' }, null, 2) + '\n');

console.log(`[postbuild] wrote ESM marker -> ${target}`);
