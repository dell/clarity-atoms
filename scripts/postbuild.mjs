// Post-build step for the publishable library.
//
// Two jobs, both operating only on the emitted output in dist/lib so that the
// TypeScript source and the webpack/babel dev build (which use bundler-style
// extensionless resolution) stay untouched:
//
//  1. Write a minimal `{"type":"module"}` marker so the emitted `.js` is
//     treated as ESM by Node and strict type-resolution tools. We cannot set
//     `"type": "module"` in the repo-root package.json because the dev tooling
//     (webpack.config.js, .babelrc.js, webpack.helper.js) uses CommonJS
//     `module.exports` and would break, so the marker is scoped to the bundle.
//
//  2. Rewrite relative import/export specifiers to include explicit `.js`
//     extensions. `tsc` (with `moduleResolution: bundler`) emits extensionless
//     specifiers like `from './Button'`, which native Node16 ESM rejects. All
//     relative imports in this codebase point at sibling FILES (no directory/
//     index imports), so appending `.js` is always correct.
import { writeFileSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const libDir = resolve(here, '../dist/lib');

// ---- 1. ESM marker -------------------------------------------------------
const markerPath = join(libDir, 'package.json');
writeFileSync(markerPath, JSON.stringify({ type: 'module' }, null, 2) + '\n');
console.log(`[postbuild] wrote ESM marker -> ${markerPath}`);

// ---- 2. Add .js extensions to relative specifiers ------------------------

// Specifiers that already carry an explicit, resolvable extension are skipped.
const HAS_EXTENSION = /\.(js|mjs|cjs|json|css|svg|png|jpg|jpeg|gif)$/;

// `from '…'` / `export … from '…'`, `import('…')`, and bare `import '…';`.
const SPECIFIER_PATTERNS = [
  /(\bfrom\s*)(['"])(\.\.?\/[^'"]+?)(['"])/g,
  /(\bimport\s*\(\s*)(['"])(\.\.?\/[^'"]+?)(['"])/g,
  /(^\s*import\s+)(['"])(\.\.?\/[^'"]+?)(['"])/gm,
];

function addExtensions(code) {
  let count = 0;
  let out = code;
  for (const pattern of SPECIFIER_PATTERNS) {
    out = out.replace(pattern, (match, pre, open, spec, close) => {
      if (HAS_EXTENSION.test(spec)) return match;
      count++;
      return `${pre}${open}${spec}.js${close}`;
    });
  }
  return { out, count };
}

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      files.push(...walk(full));
    } else if (/\.(js|d\.ts)$/.test(entry)) {
      files.push(full);
    }
  }
  return files;
}

let rewritten = 0;
let specifiers = 0;
for (const file of walk(libDir)) {
  const original = readFileSync(file, 'utf8');
  const { out, count } = addExtensions(original);
  if (count > 0) {
    writeFileSync(file, out);
    rewritten++;
    specifiers += count;
  }
}
console.log(`[postbuild] added .js extensions to ${specifiers} specifiers across ${rewritten} files`);
