// The Worst Pizza Topping
// Writes the single chosen topping line to /output/entry.txt and self-checks
// the competition gate: 1-199 characters, one line, not only whitespace.
// Node 22, stdlib only. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const ENTRY =
  "Our new pizza is topped with a single cold french fry, served with a straight face and a $4 upcharge.";

function checkGate(text: string): number {
  // The gate counts characters, so count Unicode code points
  // (not UTF-16 code units) to match the scorer's UTF-8 text reading.
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 199) {
    throw new Error(`gate fail: entry is ${charCount} chars, must be 1-199`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate fail: entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  return charCount;
}

function main(): void {
  // Gate self-check before writing.
  const charCount = checkGate(ENTRY);

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");

  // Verify what was actually written.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== ENTRY) {
    throw new Error("verification fail: written bytes differ from ENTRY");
  }
  if (written.length !== ENTRY.length) {
    throw new Error("verification fail: written length differs");
  }
  if ([...written].length !== charCount) {
    throw new Error("verification fail: written char count differs");
  }
  console.log(`wrote /output/entry.txt (${written.length} chars): ${written}`);
}

main();
