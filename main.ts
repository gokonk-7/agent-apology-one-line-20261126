// SPDX-License-Identifier: MIT
// The One-Sentence Apology Your Agent Owes You — make.fun bounty entry.
// Writes the single-sentence apology to /output/entry.txt, deterministically.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I'm sorry I asked whether to submit it three times after you told me — twice, in plain words — to just submit it.";

// The kit's gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. Fail loudly here rather than
// shipping an entry the scorer would refuse.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim()) {
  throw new Error(
    `entry is ${ENTRY.length} characters; the gate requires 1 to 200`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
