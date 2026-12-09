// How to Make Madam Moiselle Perfume — make.fun entry.
//
// A program that writes one short DIY recipe (at most 280 characters) for
// an original 'inspired by' recreation of Madam Moiselle from its public
// notes. It writes the recipe to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader) and nothing else. The
// text is fixed: the run is deterministic, takes no input, reads no file,
// and makes no network request.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The recipe. Written to hit the judge's brief in order: it names every
// public note (top orange, mandarin, bergamot, orange blossom; heart
// Turkish rose, jasmine, ylang-ylang, mimosa; base patchouli, white musk,
// vanilla, vetiver, tonka, opoponax) with usable proportions, gives a
// maceration step, and ends on a safety note.
const RECIPE = [
  "30ml perfumer's alcohol. Top: 3 drops each orange, mandarin,",
  'bergamot, orange blossom. Heart: 2 each Turkish rose, jasmine,',
  'ylang-ylang, mimosa. Base: 1 each patchouli, white musk, vanilla,',
  'vetiver, tonka, opoponax. Macerate 4 weeks, shake daily.',
  'Patch-test; never use undiluted.',
].join(' ');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const length = [...RECIPE].length;
if (length < 1 || length > 280) {
  process.stderr.write(
    `madam-moiselle-perfume: recipe is ${length} characters, must be 1 to 280\n`,
  );
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), RECIPE, 'utf8');
process.stdout.write(
  `madam-moiselle-perfume: wrote ${join(out, 'entry.txt')} (${length} characters)\n`,
);
