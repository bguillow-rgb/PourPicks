#!/usr/bin/env node
/**
 * Refresh the pairings in src/data/pairings.json from the live catalog.
 * Only pairings_with_reasons changes; every other field stays as it is.
 *
 *   node scripts/refresh-pairings.mjs [--dry-run]
 *
 * Needs EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY (the app's
 * public key; the bottles table is readable with it). Then build and commit
 * /docs to publish.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
if (!url || !key) { console.error('Missing EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_ANON_KEY'); process.exit(1); }

const file = new URL('../src/data/pairings.json', import.meta.url);
const bottles = JSON.parse(readFileSync(file, 'utf8'));
const res = await fetch(`${url}/rest/v1/bottles?select=id,pairings_with_reasons&id=in.(${bottles.map((b) => b.id).join(',')})`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
if (!res.ok) { console.error(`${res.status} ${await res.text()}`); process.exit(1); }
const live = new Map((await res.json()).map((r) => [r.id, r.pairings_with_reasons]));

let changed = 0;
for (const b of bottles) {
  const now = live.get(b.id);
  if (!now?.length) { console.error(`${b.display}: ${live.has(b.id) ? 'no pairings in the catalog' : 'no longer in the catalog'}; keeping the old ones`); continue; }
  // Same key order as the file, so the diff shows only real changes.
  const next = now.map(({ item, reason, deepCut, category }) => ({ item, reason, ...(deepCut ? { deepCut } : {}), category }));
  if (JSON.stringify(next) !== JSON.stringify(b.pairings_with_reasons)) { b.pairings_with_reasons = next; changed++; }
}
const ascii = (s) => s.replace(/[\u007f-\uffff]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
if (!process.argv.includes('--dry-run')) writeFileSync(file, `${ascii(JSON.stringify(bottles, null, 1))}`);
console.log(`${changed} of ${bottles.length} bottles changed${process.argv.includes('--dry-run') ? ' (dry run)' : ''}`);
