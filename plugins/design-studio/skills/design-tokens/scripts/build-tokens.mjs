#!/usr/bin/env node
// Turns design tokens (JSON) into CSS custom properties.
// Usage: node build-tokens.mjs <tokens-folder> <output.css>
import { writeFileSync } from 'node:fs';
import { loadTokens, checkAliases, aliasTarget, cssVar } from './lib.mjs';

const [dir = 'design/tokens', out = 'design/tokens.css'] = process.argv.slice(2);

const num = (n) => String(Math.round(n * 10000) / 10000);
const kebab = (s) => s.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());

/** One value -> CSS text. Aliases become var() so themes keep working. */
function css(value, type) {
  const target = aliasTarget(value);
  if (target) return `var(${cssVar(target)})`;
  if (typeof value === 'number') return num(value);
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) {
    if (type === 'cubicBezier') return `cubic-bezier(${value.map(num).join(', ')})`;
    if (type === 'fontFamily') return value.map((f) => (/[^a-z-]/i.test(f) ? `"${f}"` : f)).join(', ');
    if (type === 'shadow') return value.map((v) => css(v, 'shadow')).join(', ');
    return value.map((v) => css(v)).join(', ');
  }
  if ('colorSpace' in value) return color(value);
  if ('unit' in value && 'value' in value) return num(value.value) + value.unit;
  if (type === 'shadow') {
    const parts = [value.offsetX, value.offsetY, value.blur, value.spread].map((v) => css(v ?? '0'));
    return `${value.inset ? 'inset ' : ''}${parts.join(' ')} ${css(value.color)}`;
  }
  return undefined; // composite: caller writes one variable per part
}

function color({ colorSpace, components, alpha }) {
  const a = alpha === undefined || alpha === 1 ? '' : ` / ${num(alpha)}`;
  const c = components.map((x) => (x === 'none' ? 'none' : num(x))).join(' ');
  if (['oklch', 'oklab', 'lch', 'lab'].includes(colorSpace)) return `${colorSpace}(${c}${a})`;
  if (colorSpace === 'hsl') return `hsl(${components[0]} ${components[1]}% ${components[2]}%${a})`;
  return `color(${colorSpace} ${c}${a})`;
}

function declarations(map) {
  const lines = [];
  for (const [name, { value, type }] of Object.entries(map)) {
    const text = css(value, type);
    if (text !== undefined) {
      lines.push(`${cssVar(name)}: ${text};`);
      continue;
    }
    // Composite token such as typography or border: one variable per part.
    for (const [part, partValue] of Object.entries(value)) {
      const partType = part === 'fontFamily' ? 'fontFamily' : undefined;
      lines.push(`${cssVar(name)}-${kebab(part)}: ${css(partValue, partType)};`);
    }
  }
  return lines;
}

const block = (selector, lines, indent = '') =>
  `${indent}${selector} {\n${lines.map((l) => `${indent}  ${l}`).join('\n')}\n${indent}}\n`;

try {
  const tokens = loadTokens(dir);
  checkAliases(tokens);

  const light = declarations(tokens.base);
  const dark = declarations(tokens.dark);
  let output = `/* Generated from ${dir}/*.json. Do not edit by hand: change the JSON and rebuild. */\n\n`;
  output += block(':root', ['color-scheme: light;', ...light]);
  if (dark.length) {
    output += '\n' + block('[data-theme="dark"]', ['color-scheme: dark;', ...dark]);
    output += `\n@media (prefers-color-scheme: dark) {\n${block(':root:not([data-theme="light"])', ['color-scheme: dark;', ...dark], '  ')}}\n`;
  }
  writeFileSync(out, output);
  console.log(`Wrote ${out}: ${light.length} variables, ${dark.length} dark overrides.`);
} catch (error) {
  console.error(`Token build failed: ${error.message}`);
  process.exit(1);
}
