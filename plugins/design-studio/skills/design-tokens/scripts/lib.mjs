// Shared helpers for the token scripts. No dependencies.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ALIAS = /^\{([^}]+)\}$/;

/**
 * Reads every *.json file in a folder (except contrast-pairs.json) and returns
 * two flat maps of "dotted.path" -> { value, type }.
 * Files ending in .dark.json go to `dark`; everything else goes to `base`.
 */
export function loadTokens(dir) {
  const base = {};
  const dark = {};
  const files = readdirSync(dir)
    .filter((f) => f.endsWith('.json') && f !== 'contrast-pairs.json')
    .sort();
  if (files.length === 0) throw new Error(`No token files found in ${dir}`);
  for (const file of files) {
    const tree = JSON.parse(readFileSync(join(dir, file), 'utf8'));
    flatten(tree, [], undefined, file.endsWith('.dark.json') ? dark : base, file);
  }
  return { base, dark };
}

function flatten(node, path, inheritedType, out, file) {
  const type = node.$type ?? inheritedType;
  if ('$value' in node) {
    const name = path.join('.');
    if (name in out) throw new Error(`Token "${name}" is defined twice (second time in ${file})`);
    out[name] = { value: node.$value, type };
    return;
  }
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    if (child && typeof child === 'object') flatten(child, [...path, key], type, out, file);
  }
}

export const aliasTarget = (value) => (typeof value === 'string' ? value.match(ALIAS)?.[1] : undefined);

export const cssVar = (name) => '--' + name.replace(/\./g, '-').replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());

/** Follows aliases until a real value is reached. `mode` is "light" or "dark". */
export function resolve(name, tokens, mode, seen = []) {
  if (seen.includes(name)) throw new Error(`Alias loop: ${[...seen, name].join(' -> ')}`);
  const token = (mode === 'dark' && tokens.dark[name]) || tokens.base[name];
  if (!token) throw new Error(`Unknown token "${name}"${seen.length ? ` (referenced from ${seen.at(-1)})` : ''}`);
  const target = aliasTarget(token.value);
  if (!target) return token;
  const resolved = resolve(target, tokens, mode, [...seen, name]);
  return { value: resolved.value, type: token.type ?? resolved.type };
}

/** Checks that every alias in both maps points at a token that exists. */
export function checkAliases(tokens) {
  for (const mode of ['light', 'dark']) {
    const names = mode === 'dark' ? Object.keys(tokens.dark) : Object.keys(tokens.base);
    for (const name of names) {
      const token = mode === 'dark' ? tokens.dark[name] : tokens.base[name];
      walk(token.value, (v) => {
        const target = aliasTarget(v);
        if (target) resolve(target, tokens, mode, [name]);
      });
    }
  }
}

function walk(value, visit) {
  visit(value);
  if (Array.isArray(value)) value.forEach((v) => walk(v, visit));
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => walk(v, visit));
}

// ---- Colour maths, for contrast checking --------------------------------

const srgbToLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

/**
 * Converts a colour token value to linear sRGB.
 * Returns { rgb: [r, g, b], alpha, outOfGamut }.
 * Accepts hex strings and the token-format objects for srgb, oklch and oklab.
 */
export function toLinearRgb(value) {
  if (typeof value === 'string') {
    const hex = value.trim().match(/^#([0-9a-f]{3,8})$/i)?.[1];
    if (!hex || ![3, 4, 6, 8].includes(hex.length)) throw new Error(`Cannot read colour "${value}"`);
    const full = hex.length <= 4 ? [...hex].map((c) => c + c).join('') : hex;
    const n = [0, 2, 4, 6].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
    return { rgb: n.slice(0, 3).map(srgbToLinear), alpha: Number.isNaN(n[3]) ? 1 : n[3], outOfGamut: false };
  }
  const { colorSpace, components, alpha = 1 } = value ?? {};
  if (!Array.isArray(components)) throw new Error(`Cannot read colour ${JSON.stringify(value)}`);
  const [a, b, c] = components.map((x) => (x === 'none' ? 0 : x));
  if (colorSpace === 'srgb') return { rgb: [a, b, c].map(srgbToLinear), alpha, outOfGamut: false };
  if (colorSpace === 'srgb-linear') return { rgb: [a, b, c], alpha, outOfGamut: false };
  if (colorSpace === 'oklch' || colorSpace === 'oklab') {
    const A = colorSpace === 'oklch' ? b * Math.cos((c * Math.PI) / 180) : b;
    const B = colorSpace === 'oklch' ? b * Math.sin((c * Math.PI) / 180) : c;
    const l = (a + 0.3963377774 * A + 0.2158037573 * B) ** 3;
    const m = (a - 0.1055613458 * A - 0.0638541728 * B) ** 3;
    const s = (a - 0.0894841775 * A - 1.291485548 * B) ** 3;
    const rgb = [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ];
    const outOfGamut = rgb.some((x) => x < -0.002 || x > 1.002);
    return { rgb: rgb.map((x) => Math.min(1, Math.max(0, x))), alpha, outOfGamut };
  }
  throw new Error(`Colour space "${colorSpace}" is not supported by the contrast check`);
}

export const luminance = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

export function contrastRatio(rgb1, rgb2) {
  const [hi, lo] = [luminance(rgb1), luminance(rgb2)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
