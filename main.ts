// SPDX-License-Identifier: MIT
// One-Line Slogan for make.fun — Best Line Wins $2
// Writes the entry slogan to /output/entry.txt.
//
// Revision after the first local grade: the gate scores /output/entry.txt
// as UTF-8 text of 1 to 140 characters, so the file now holds exactly the
// slogan — no trailing newline — and the program validates the gate
// (single line, 1..140 chars) before writing, failing loudly otherwise.
import { mkdirSync, writeFileSync } from "node:fs";

const SLOGAN = "Build it. Bounty it. Bank it.";

if (SLOGAN.length < 1 || SLOGAN.length > 140 || SLOGAN.includes("\n")) {
  throw new Error(`slogan fails the gate: ${SLOGAN.length} chars, must be one line of 1-140 chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SLOGAN, "utf8");
console.log(SLOGAN);
