// Push local src/data/portfolio.ts → Supabase `portfolio_content` table.
// Usage:
//   1. Run supabase/schema.sql in Supabase SQL Editor once.
//   2. Set env: SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY (see .env.example)
//   3. npm run content:push
//
// Why the regex transform? portfolio.ts is plain data + types, so we strip
// types and evaluate it in Node without extra TS tooling.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const tsPath = path.join(root, 'src', 'data', 'portfolio.ts');

const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY env vars.');
  process.exit(1);
}

let src = readFileSync(tsPath, 'utf8');
// Remove type-only exports/annotations (good enough for this data file)
src = src
  .replace(/^export type .*$/gm, '')
  .replace(/^export interface .*$/gm, '')
  .replace(/:\s*(Palette|ProfileId|SectionId|Project|Episode|Season|Achievement|Certification|Skill|SkillCategory|TopPick|IntroSlide|Metric)\b(\[\])?/g, '')
  .replace(/ as const/g, '')
  .replace(/export const /g, 'globalThis.__CMS__.');

globalThis.__CMS__ = {};
try {
  // eslint-disable-next-line no-eval
  (0, eval)(src + '\n;globalThis.__CMS__;');
} catch (e) {
  console.error('Could not evaluate portfolio.ts:', e.message);
  process.exit(1);
}

const data = globalThis.__CMS__;
const KEYS = [
  'profile', 'projects', 'seasons', 'skillCategories', 'skillEvidence',
  'achievements', 'certifications', 'topPicks', 'introSlides', 'education', 'experience',
];

for (const key of KEYS) {
  if (data[key] === undefined) {
    console.warn(`skip ${key}: not found`);
    continue;
  }
  const res = await fetch(`${url}/rest/v1/portfolio_content`, {
    method: 'POST',
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates',
    },
    body: JSON.stringify({ key, data: data[key] }),
  });
  if (!res.ok) {
    console.error(`push ${key} failed:`, res.status, await res.text());
    process.exit(1);
  }
  console.log(`pushed ${key}`);
}
console.log('Done. Edit rows in Supabase Table Editor — site picks them up live.');
