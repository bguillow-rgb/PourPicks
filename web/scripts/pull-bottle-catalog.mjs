#!/usr/bin/env node
// Refreshes src/data/bottles/catalog-snapshot.json (flavor tags and pairings)
// from the Pour Picks catalog. Read only: one SELECT through the Supabase CLI,
// run from the app repo because that is the linked project.
//
//   node scripts/pull-bottle-catalog.mjs
//   POUR_APP_DIR=~/somewhere/pour-picks node scripts/pull-bottle-catalog.mjs
//
// Pairings are held to the catalog's quality bar. A bottle that misses it gets
// no pairings section on its page, and is listed at the end of the run.
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'bottles');
const app = process.env.POUR_APP_DIR || join(homedir(), 'Projects', 'pour-picks');

const ids = readdirSync(dir).filter((f) => f.endsWith('.ts'))
  .flatMap((f) => [...readFileSync(join(dir, f), 'utf8').matchAll(/slug: '([^']+)', id: '([0-9a-f]{8})'/g)])
  .map((m) => ({ slug: m[1], id: m[2] }));

const sql = `select left(id::text,8) as id, flavors, pairings_with_reasons as pairings
  from bottles where left(id::text,8) in (${ids.map((b) => `'${b.id}'`).join(',')})`;
const { rows } = JSON.parse(execFileSync('supabase', ['db', 'query', '--linked', '-o', 'json', sql],
  { cwd: app, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }));

const BANNED = /cigar|robusto|toro\b|corona|churchill|ligero|maduro|dark chocolate|breakfast|indulgen|harmon|symphony|elevat|[\u2013\u2014]/i;
function vet(pairings) {
  if (!Array.isArray(pairings)) return { why: 'none with reasons' };
  const bad = pairings.find((p) => !p.item || !p.reason || p.item.length > 40 || BANNED.test(p.item + ' ' + p.reason));
  if (bad) return { why: `"${bad.item}"` };
  if (pairings.length < 3) return { why: `only ${pairings.length}` };
  return { ok: pairings.map(({ item, reason }) => ({ item, reason })) };
}

const out = {};
const waiting = [];
for (const { slug, id } of ids) {
  const found = rows.filter((r) => r.id === id);
  if (found.length !== 1) throw new Error(`${slug}: ${found.length} catalog rows for ${id}`);
  const v = vet(found[0].pairings);
  if (!v.ok) waiting.push(`${slug}: ${v.why}`);
  out[id] = { flavors: found[0].flavors || [], pairings: v.ok || [] };
}
writeFileSync(join(dir, 'catalog-snapshot.json'),
  JSON.stringify({ pulled: new Date().toISOString().slice(0, 10), bottles: out }, null, 1) + '\n');
console.log(`${ids.length} bottles, ${ids.length - waiting.length} with pairings that pass`);
if (waiting.length) console.log(`No pairings section yet:\n  ${waiting.join('\n  ')}`);
