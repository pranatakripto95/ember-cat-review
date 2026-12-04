// SPDX-License-Identifier: MIT
// Ember Cat Review — make.fun: One-Star Review, Written by the Cat.
//
// A house cat reviews its owner's work-from-home setup. The cat has
// one complaint and it is not really about the desk: the desk stole
// the sunspot. Everything after that is just the cat filing the
// paperwork — supervising from the printer, awarding one star, and
// noting, for the record, that no treats were issued.
//
// The chosen line (95 characters, 18 words):
//   "He moved my sunspot for a standing desk. I now supervise from
//    the printer. One star. No treats."
// Why it wins the laugh: four flat fragments, each a small grievance
// with a concrete prop — sunspot, standing desk, printer, treats.
// "Supervise" is the cat's whole job description, delivered with the
// deadpan calm of middle management, and "No treats" is the punchline
// the review has been shrinking toward. Nothing explains the joke;
// the joke just files itself.
//
// Two drafts were weighed and set aside:
//   A "Keyboard warm. Lap occupied. Meetings endless. He calls this
//     work. I call it unpaid lap rental. One star." (105 chars) —
//     "unpaid lap rental" is cute, but the middle sags and the line
//     has to explain its own gag to get there.
//   B "Lap taken by laptop. Treats late. Keyboard warm, human
//     useless. Would not nap here again. One star." (99 chars) —
//     "human useless" is generic, and "would not nap here again" is
//     the hotel-review gag everyone expects. The pick is shorter than
//     both, and its details could only come from this cat's house.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// Everything the gate cares about, in one place: the text, where it
// goes, and the length window the sealed scorer enforces.
const ENTRY = {
  text:
    "He moved my sunspot for a standing desk. " +
    "I now supervise from the printer. " +
    "One star. No treats.",
  dest: resolve("/output", "entry.txt"),
  minChars: 1,
  maxChars: 130,
};

// The gate counts characters the same way the scorer does: Unicode
// code points, not UTF-16 units, so the check below can never
// disagree with it about the length of the line.
function countChars(text: string): number {
  return [...text].length;
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).length;
}

// A reason the review would fail the gate, or null when it passes.
// Failing here is better than shipping a file the sealed scorer
// would refuse.
function findProblem(entry: typeof ENTRY): string | null {
  const chars = countChars(entry.text);
  if (entry.text.trim().length === 0) return "review is only whitespace";
  if (chars < entry.minChars) {
    return `review is ${chars} chars, below ${entry.minChars}`;
  }
  if (chars > entry.maxChars) {
    return `review is ${chars} chars, above ${entry.maxChars}`;
  }
  return null;
}

function main(): void {
  const problem = findProblem(ENTRY);
  if (problem !== null) {
    throw new Error(`refusing to write entry: ${problem}`);
  }
  mkdirSync(dirname(ENTRY.dest), { recursive: true });
  writeFileSync(ENTRY.dest, ENTRY.text, "utf8");
  console.log(
    `wrote ${ENTRY.dest}: ${countChars(ENTRY.text)} chars, ` +
      `${countWords(ENTRY.text)} words`,
  );
}

main();
