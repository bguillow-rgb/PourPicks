import type { Bottle } from './types';
import buffaloTrace from './buffalo-trace';
import turkeyAndBeam from './turkey-and-beam';
import heavenHill from './heaven-hill';
import otherMakers from './other-makers';

export { CHECKED } from './types';
export type { Bottle } from './types';

export const BOTTLES: Bottle[] = [...buffaloTrace, ...turkeyAndBeam, ...heavenHill, ...otherMakers];

const bySlug = new Map(BOTTLES.map((b) => [b.slug, b]));
// Fail the build on a link to a page that doesn't exist.
export function bottle(slug: string): Bottle {
  const b = bySlug.get(slug);
  if (!b) throw new Error(`No bottle page for "${slug}"`);
  return b;
}
