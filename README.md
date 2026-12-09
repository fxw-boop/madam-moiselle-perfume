# How to Make Madam Moiselle Perfume

Entry for make.fun's "How to Make Madam Moiselle Perfume" bounty
(`u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374`).

A program that writes one short DIY recipe, at most 280 characters, for
an original 'inspired by' recreation of Madam Moiselle from its public
notes: top orange, mandarin, bergamot, orange blossom; heart Turkish
rose, jasmine, ylang-ylang, mimosa; base patchouli, white musk, vanilla,
vetiver, tonka, opoponax. Proportions by drops in 30ml perfumer's
alcohol, 4 weeks' maceration, and a safety note.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Writes `out/entry.txt` (279 characters). Node 22.18+ (the grader runs
Node 22.23.4). Standard library only, no input, no network, deterministic.

## Status

Built locally on 2026-12-09. Not submitted — waiting for the user's
confirmation. Entry closes 2026-12-10 00:30 UTC; next blind round
2026-12-09 08:30 UTC.
