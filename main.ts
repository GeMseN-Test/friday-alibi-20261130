// The Friday Afternoon Alibi — entry program.
// Writes one fixed alibi line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic: no randomness, no clock, no network. Two runs = byte-identical.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I taught the 4:30 Friday stand-up to recur into Monday; it RSVPs to itself, and my scheduler files weekends as fiction.";

// Gate from RULES.txt: UTF-8 text, 1-160 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  console.error(`entry line fails the gate: ${LINE.length} characters`);
  process.exit(1);
}

// The line is 119 characters: inside the 55-80% sweet spot of the 160 limit.
// A trailing newline is written so entry.txt is a proper one-line text file.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${LINE.length} characters to ${outPath}`);
