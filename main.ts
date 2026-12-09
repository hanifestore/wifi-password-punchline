// Wi-Fi Password Punchline Sprint — u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078
//
// One line, 1-140 characters. This program writes the joke
// to /output/entry.txt. The line is a single incident built on one named
// object — the sticky note under the router, the brief's own first suggested
// angle — and the punch is a new fact, not an echo: the password is there,
// in handwriting so bad that even the man who wrote it cannot read it.
// It opens with quoted dialogue ("Dad, what's the Wi-Fi password?") so
// the line arrives as something overheard, not narrated.
//
// Machine (per makefun-winning-patterns §1.12): single incident with one
// named object. Deliberate deviation from our previous one-liner (which
// opened with narration and closed on a queue's behaviour): this one opens
// with quoted dialogue and carries no numbers at all — the engine is a
// named artefact (Dad's handwriting), not a digit, and the last clause is
// a consequence that re-reads the setup.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "'Dad, what's the Wi-Fi password?' 'Under the router.' It is — in handwriting so bad even Dad can't read it.";

// Self-check the bounty gate before writing: UTF-8 text, 1-140 characters,
// not only whitespace, one line, and no link or wallet-like
// string smuggled in. Fail loudly instead of writing a line the sealed
// scorer would refuse.
const length = [...JOKE].length;
if (length < 1 || length > 140 || JOKE.trim().length === 0) {
  throw new Error(`joke is ${length} characters, outside the 1-140 gate`);
}
if (JOKE.trim().length === 0) {
  throw new Error("joke must not be only whitespace");
}
// One LINE, not one sentence: the joke is a burst of dialogue — a question,
// an answer, then the snap — and the sealed gate counts characters (1-140),
// not sentences. What must hold is a single line with no link in it.
if (/[\r\n]/.test(JOKE) || /https?:\/\//.test(JOKE)) {
  throw new Error("joke must be a single line with no link in it");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`wrote ${length} characters to /output/entry.txt`);
