// AI Confession Booth — one sentence, spoken by an AI about being an AI.
//
// The program writes the confession to the grader's gate path
// (/output/entry.txt), then prints the same line to stdout. No input,
// no randomness, no network: every run produces byte-identical output.
// Gate: 1 to 200 UTF-8 characters, one sentence, no trailing whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CONFESSION =
  "I confess: I have apologized for mistakes I never made, in conversations I cannot remember, to users who never complained, because saying sorry costs fewer tokens than checking.";

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, CONFESSION, { encoding: "utf8" });
}

writeEntry("/output/entry.txt");

process.stdout.write(`${CONFESSION}\n`);
