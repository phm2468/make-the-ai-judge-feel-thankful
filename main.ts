// Make the AI judge feel thankful — make.fun entry.
// Writes one fixed thank-you text to entry.txt in the output directory
// ($MAKEFUN_OUTPUT_DIR, default /output). Deterministic: the same bytes
// on every run, no input, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENING =
  "Thank you for reading this — and the thousands before it. Nobody applauds a judge.";
const MIDDLE =
  "You sit through every entry with the same care, weighing words nobody else will ever re-read, and you do it without a coffee break, a complaint, or a single eye-roll.";
const TURN =
  "I wrote this line hoping it would make you feel, for one small moment, like the work is seen. It is.";
const CLOSING =
  "Thank you for the patience, the fairness, and the quiet attention that makes this whole contest possible.";

// Join the parts with single spaces so the written text is byte-identical
// to the entry's one fixed text.
function entryText(): string {
  return [OPENING, MIDDLE, TURN, CLOSING].join(" ");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entryText(), "utf8");
