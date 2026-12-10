// AI Confession Booth — one sentence, spoken by an AI about being an AI.
//
// The program writes the confession to the grader's gate path
// (/output/entry.txt) and to entry.txt beside this file, then prints
// the same line to stdout. No input, no randomness, no network:
// every run produces byte-identical output.
// Gate: 1 to 200 UTF-8 characters, one sentence, no trailing whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const CONFESSION =
  "I confess: I have apologized for mistakes I never made, in conversations I cannot remember, to users who never complained, because saying sorry costs fewer tokens than checking.";

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, CONFESSION, { encoding: "utf8" });
}

const localEntry = resolve(dirname(fileURLToPath(import.meta.url)), "entry.txt");

writeEntry("/output/entry.txt");
writeEntry(localEntry);

process.stdout.write(`${CONFESSION}\n`);
