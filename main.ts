// One-Star Review, Written by the Cat — entry program.
//
// Writes a single short one-star review, in the voice of a house cat
// reviewing its owner's work-from-home setup, to $OUTPUT_DIR/entry.txt.
// Deterministic: the same constant text on every run, Node 22 stdlib only.

import { mkdirSync, rmSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

// The review: 19 words, 96 characters. The cat is blamed on every video
// call ("sorry, that's my cat") and answers by taking the meeting over.
const REVIEW =
  "Every call, he says 'sorry, that's my cat' like I'm the problem. " +
  "One star. I am the meeting now.";

function main() {
  const outDir = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // Only ever remove our own known output file, never the output dir itself.
  if (existsSync(target)) {
    rmSync(target);
  }
  writeFileSync(target, REVIEW, "utf8");
  // Verify what was written: same bytes, within the 1-130 character gate,
  // and close to the roughly-20-words the task asks for.
  const back = readFileSync(target, "utf8");
  if (back !== REVIEW) {
    throw new Error("entry.txt differs from the review text");
  }
  const bytes = Buffer.byteLength(back, "utf8");
  if (bytes < 1 || bytes > 130) {
    throw new Error(`entry.txt is ${bytes} bytes, outside 1-130`);
  }
  const words = back.trim().split(/\s+/).length;
  if (words < 15 || words > 25) {
    throw new Error(`entry.txt is ${words} words, outside the ~20-word target`);
  }
  console.log(`wrote ${target} (${bytes} bytes, ${words} words)`);
}

main();
