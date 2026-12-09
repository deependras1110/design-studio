#!/usr/bin/env node
// Checks the colour pairs listed in <tokens-folder>/contrast-pairs.json
// against WCAG 2 contrast ratios, in light and dark mode.
// Usage: node check-contrast.mjs <tokens-folder>
// Exits with code 1 if any pair fails.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadTokens, resolve, toLinearRgb, contrastRatio } from './lib.mjs';

const [dir = 'design/tokens'] = process.argv.slice(2);

try {
  const tokens = loadTokens(dir);
  const pairs = JSON.parse(readFileSync(join(dir, 'contrast-pairs.json'), 'utf8'));
  const modes = Object.keys(tokens.dark).length ? ['light', 'dark'] : ['light'];
  const warnings = new Set();
  let failures = 0;

  const read = (name, mode) => {
    const colour = toLinearRgb(resolve(name, tokens, mode).value);
    if (colour.outOfGamut) warnings.add(`${name} (${mode}) is outside sRGB; most screens will show a duller colour.`);
    if (colour.alpha < 1) warnings.add(`${name} (${mode}) is transparent; it was checked as if solid.`);
    return colour.rgb;
  };

  for (const mode of modes) {
    console.log(`\n${mode.toUpperCase()}`);
    for (const { text, on, min = 4.5 } of pairs) {
      const ratio = contrastRatio(read(text, mode), read(on, mode));
      const pass = ratio >= min;
      if (!pass) failures++;
      console.log(`  ${pass ? 'pass' : 'FAIL'}  ${ratio.toFixed(2).padStart(5)} (needs ${min})  ${text} on ${on}`);
    }
  }

  if (warnings.size) console.log('\nWarnings\n' + [...warnings].map((w) => `  ${w}`).join('\n'));
  console.log(failures ? `\n${failures} pair(s) below the required contrast.` : '\nAll pairs pass.');
  process.exit(failures ? 1 : 0);
} catch (error) {
  console.error(`Contrast check failed to run: ${error.message}`);
  process.exit(2);
}
