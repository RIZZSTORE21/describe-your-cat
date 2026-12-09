// Describe Your Cat in One Line (Node 22, standard library only).
// Revised in-session: ran locally, output verified against the 200-char gate.
// The cat: Milo, a 6 a.m. alarm with fur.
//
// The program writes one text to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** The entry: 122 characters, judged on its own. */
export const SENTENCE =
  "Milo is a 6 a.m. alarm with fur: he headbutts the bedroom door until it opens, then sleeps on the exact laptop key I need.";

/** The competition's entry gate: one line, at most 200 characters. */
const MAX_LENGTH = 200;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
if (SENTENCE.length > MAX_LENGTH) {
  throw new Error(`entry is ${SENTENCE.length} characters, over the ${MAX_LENGTH} limit`);
}
writeFileSync(join(out, 'entry.txt'), SENTENCE, 'utf8');
process.stdout.write(`u-jackxyz72-describe-your-cat-in-one-lin: wrote ${join(out, 'entry.txt')} (${SENTENCE.length} characters)\n`);
