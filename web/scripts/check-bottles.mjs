#!/usr/bin/env node
// Checks the built /bottles pages. Run after a build:
//   node scripts/check-bottles.mjs [build dir, default dist]
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = process.argv[2] || 'dist';
const dir = join(root, 'bottles');
const files = readdirSync(dir).filter((f) => f.endsWith('.html'));
const problems = [];
const seen = new Map();
const counts = [];
const strip = (h) => h.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')
  .replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

for (const f of files) {
  const slug = f.replace('.html', '');
  const html = readFileSync(join(dir, f), 'utf8');
  const bad = (m) => problems.push(`${slug}: ${m}`);
  const title = strip(html.match(/<title>(.*?)<\/title>/)[1]);
  const desc = strip(html.match(/name="description" content="(.*?)"/)[1].replace(/&quot;/g, '"'));
  if (title.length < 45 || title.length > 60) bad(`title is ${title.length}: ${title}`);
  if (desc.length < 135 || desc.length > 160) bad(`description is ${desc.length}`);
  if (!html.includes(`<link rel="canonical" href="https://pourpicks.app/bottles/${slug}"`)) bad('canonical');
  if (/[\u2013\u2014]|&[mn]dash;/.test(html)) bad('has a long dash');
  if ((html.match(/<h1/g) || []).length !== 1) bad('h1 count');

  const types = [];
  for (const [, j] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { types.push(JSON.parse(j)['@type']); } catch { bad('JSON-LD does not parse'); }
  }
  for (const t of ['WebPage', 'BreadcrumbList', 'FAQPage']) {
    if (types.filter((x) => x === t).length !== 1) bad(`${t} appears ${types.filter((x) => x === t).length} times`);
  }
  if (/AggregateRating|"Offer"|"Review"/.test(html)) bad('rating, offer or review markup');
  for (const [, src] of html.matchAll(/<img[^>]+src="([^"]+)"/g)) {
    if (!src.startsWith('/') || !existsSync(join(root, src))) bad(`image ${src}`);
  }
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    if (href !== '/' && !existsSync(join(root, href)) && !existsSync(join(root, `${href}.html`))) bad(`dead link ${href}`);
  }

  // Words written for this bottle: the page text minus lines every page shares.
  const main = html.match(/<main[\s\S]*?<\/main>/)[0];
  const own = [...main.matchAll(/<(p|td|li)[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => strip(m[2]))
    .filter((t) => !/^(Pour Picks is an iPhone app|Checked |Download on|In the Pour Picks catalog|Bottles \/)/.test(t));
  const words = own.join(' ').split(/\s+/).length;
  counts.push([words, slug]);
  if (words < 300) bad(`only ${words} words of its own`);
  for (const t of own.join(' ').split(/(?<=[.?!])\s+/)) {
    if (t.split(' ').length < 9) continue;
    if (seen.has(t) && seen.get(t) !== slug) bad(`shares a sentence with ${seen.get(t)}: ${t}`);
    seen.set(t, slug);
  }
}
counts.sort((a, b) => a[0] - b[0]);
console.log(`${files.length} pages, words of their own: ${counts[0]} to ${counts.at(-1)}, median ${counts[counts.length >> 1][0]}`);
console.log(problems.length ? problems.join('\n') : 'No problems found');
process.exit(problems.length ? 1 : 0);
