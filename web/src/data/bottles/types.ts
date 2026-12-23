// One entry per page under /bottles. The words here are written by hand from
// the maker's own page. Flavor tags and pairings are NOT here: they come from
// catalog-snapshot.json, which scripts/pull-bottle-catalog.mjs refreshes.
//
// Rules for adding a bottle:
//  - Every fact needs a link in `sources`. If the maker doesn't publish it,
//    say so on the page or leave it out.
//  - `notes` paraphrases the maker's tasting notes and is labeled as theirs.
//  - `price` only when a named page lists one. Never from the catalog.
//  - `photo` only when the maker's written yes covers the website. The record
//    is kept outside this repo.
export interface Bottle {
  slug: string;
  id: string; // catalog id
  name: string; // what people call it
  maker: string;
  style: string;
  proof: string; // as the maker states it
  proofNum?: number; // omit when the proof changes by batch
  age: string;
  grain: string;
  desc: string; // meta description, 140 to 160 characters
  quick: string; // 40 to 70 words
  sections: [string, ...string[]][]; // [question, paragraph, ...]
  notes: string;
  similar: [string, string][]; // [slug, why]
  faqs: [string, string][];
  sources: [string, string][];
  price?: { amount: string; by: string };
  photo?: { file: string; alt: string; credit: string; creditUrl?: string };
}
export const CHECKED = '2026-12-23';
export const LAW: Record<string, [string, string]> = {
  types: ['27 CFR 5.143, federal whiskey types', 'https://www.law.cornell.edu/cfr/text/27/5.143'],
  bib: ['27 CFR 5.88, bottled in bond', 'https://www.law.cornell.edu/cfr/text/27/5.88'],
  age: ['27 CFR 5.74, age statements', 'https://www.law.cornell.edu/cfr/text/27/5.74'],
};
