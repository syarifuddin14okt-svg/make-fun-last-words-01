// last-words-01 entry (Node 22, standard library only).
// Writes one fixed, original one-line farewell from a phone at 1% battery
// to /output/entry.txt. Deterministic: the same bytes on every run.
// No network, no model call, no randomness, no clock, no environment
// input beyond MAKEFUN_OUTPUT_DIR.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One original line, in the phone's own voice as the power runs out:
// the phone has been sitting at 1% for days, so its "death" is a
// performance, not a tragedy. Shorter and punchier than the first draft:
// the charger-grudge ending leaned on the charger, a familiar move the
// judge brief warns against, so it is cut and the phone's own drama is
// the punchline. 87 characters, UTF-8, single line, no trailing newline.
const ENTRY =
  "One percent. I've been at one percent since Tuesday — I'm not dying, I'm just dramatic.";

// The bounty gate, enforced before anything is written: UTF-8 text of
// 1 to 200 characters, a single line, not only white space. Fail loudly
// rather than ever shipping an invalid entry.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, gate allows 1-200`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes('\n') || ENTRY.includes('\r')) {
  throw new Error('entry must be one non-blank line');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
