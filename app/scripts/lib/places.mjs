// Finds the town of each real example, so it can be pinned on the map.
// The research gives names, never coordinates. Towns are looked up in the GeoNames gazetteer
// (npm "cities.json"); places it does not hold are listed by hand in config/places.json.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { APP } from './library.mjs';
import { fold } from './text.mjs';

const require = createRequire(import.meta.url);

export const ISO = {
  Netherlands: 'NL', Belgium: 'BE', Luxembourg: 'LU', France: 'FR', Denmark: 'DK', Germany: 'DE', Austria: 'AT', Switzerland: 'CH',
  Poland: 'PL', Czechia: 'CZ', Slovakia: 'SK', Hungary: 'HU', Slovenia: 'SI', Croatia: 'HR', Latvia: 'LV', Italy: 'IT', Spain: 'ES', Monaco: 'MC',
  // not covered yet; listed so a later run lights up without a code change
  Estonia: 'EE', Lithuania: 'LT', Norway: 'NO', Sweden: 'SE', Finland: 'FI', 'United Kingdom': 'GB', Ireland: 'IE', Portugal: 'PT', Romania: 'RO', Bulgaria: 'BG',
  Serbia: 'RS', 'Bosnia and Herzegovina': 'BA', Montenegro: 'ME', Albania: 'AL', Greece: 'GR', 'North Macedonia': 'MK', Ukraine: 'UA', Belarus: 'BY', Moldova: 'MD', Liechtenstein: 'LI', Russia: 'RU', Turkey: 'TR', 'Faroe Islands': 'FO', Iceland: 'IS', Malta: 'MT',
};
export const COUNTRY = Object.fromEntries(Object.entries(ISO).map(([name, iso]) => [iso, name]));

const key = (s) => fold(s).replace(/[’'`.-]/g, ' ').replace(/\b(?:st|sankt)\b/g, 'saint').replace(/\bste\b/g, 'sainte').replace(/\s+/g, ' ').trim();

export function gazetteer() {
  const byName = new Map();
  for (const c of require('cities.json')) {
    if (!COUNTRY[c.country]) continue;
    const k = key(c.name);
    if (!byName.has(k)) byName.set(k, []);
    byName.get(k).push({ name: c.name, iso: c.country, lat: Number(c.lat), lon: Number(c.lng) });
  }
  return byName;
}

const manual = JSON.parse(readFileSync(join(APP, 'config', 'places.json'), 'utf8'));

export function mapsQuery(url) {
  try { return new URL(url).searchParams.get('query') ?? ''; } catch { return ''; }
}

const pieces = (s) => {
  const inside = [...s.matchAll(/\(([^()]*)\)/g)].flatMap((m) => m[1].split(','));
  const outside = s.replace(/\([^()]*\)/g, '').split(/,| and |;/).reverse();
  return [...outside, ...inside].map((p) => p.trim().replace(/^(?:near|outside|in|at|by)\s+/i, '')).filter(Boolean);
};

/**
 * @param {string} name the example's name, which usually ends in ", Town"
 * @param {string} query the Google Maps query, which usually ends in ", Town, Country"
 * @param {string[]} isos the entry's countries
 */
export function locate(byName, { name, query = '', isos }) {
  const seen = new Set();
  const candidates = [...pieces(name), ...pieces(query)].filter((p) => { const k = key(p); if (seen.has(k)) return false; seen.add(k); return true; });
  for (const part of candidates) {
    const rule = manual.towns[part];
    if (rule && (!rule.only || isos.includes(rule.iso))) return byRule(byName, part, rule);
  }
  for (const pool of [isos, null]) {
    for (const part of candidates) {
      if (ISO[part] || part.length < 3) continue;
      const hits = (byName.get(key(part)) ?? []).filter((c) => !pool || pool.includes(c.iso));
      if (hits.length === 1 || (hits.length > 1 && spread(hits) < 0.15)) return { town: hits[0].name, iso: hits[0].iso, lat: hits[0].lat, lon: hits[0].lon, approx: false };
      if (hits.length > 1) return { town: part, choices: hits };
    }
  }
  return null;
}

function byRule(byName, part, rule) {
  const hits = (byName.get(key(rule.near)) ?? []).filter((c) => c.iso === rule.iso);
  const hit = rule.by ? hits.find((c) => Math.hypot(c.lat - rule.by[0], c.lon - rule.by[1]) < 0.2) : hits[0];
  if (!hit || (!rule.by && hits.length > 1 && spread(hits) > 0.15)) throw new Error(`config/places.json: "${rule.near}" (${rule.iso}) does not name one town in the gazetteer`);
  if (rule.at) {
    const reach = rule.iso === 'IS' ? 130 : 55; // Iceland's towns lie far apart
    if (Math.hypot(rule.at[0] - hit.lat, (rule.at[1] - hit.lon) * Math.cos(hit.lat * Math.PI / 180)) * 111 > reach) throw new Error(`config/places.json: "${part}" lies more than ${reach} km from "${rule.near}"`);
    return { town: part, iso: rule.as ?? hit.iso, lat: rule.at[0], lon: rule.at[1], approx: false };
  }
  return { town: rule.exact ? part.replace(/ City$| NV$/, '') : part, iso: rule.as ?? hit.iso, lat: hit.lat, lon: hit.lon, approx: !rule.exact };
}

const spread = (hits) => Math.max(...hits.map((h) => Math.hypot(h.lat - hits[0].lat, h.lon - hits[0].lon)));
