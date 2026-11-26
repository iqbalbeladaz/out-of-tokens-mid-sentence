// Out of Tokens, Mid-Sentence — make.fun bounty entry.
//
// The program writes exactly one line to /output/entry.txt: the error
// message an AI agent shows when it runs out of tokens mid-sentence.
// The line must stand on its own (no conversation before it), be a
// single line of 1-140 characters, and be funny first, fresh second —
// the house judge compares entries two at a time on humour, then
// freshness.
//
// The winning line: the joke is that the punchline itself is the thing
// the agent could not afford. It is self-referential about the token
// budget (the actual constraint in the brief), it has a setup and a
// payoff in one breath, and it avoids the obvious gag every other
// entry will reach for — cutting the error message itself off mid-word.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Out of tokens mid-sentence. I had a punchline, but it cost one token more than I had.";

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > 140) {
    throw new Error(`entry is ${ENTRY.length} characters; gate requires 1-140`);
  }
  if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
    throw new Error("entry must be a single line with no surrounding whitespace");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(join(OUTPUT_PATH), ENTRY, "utf8");
}

main();
