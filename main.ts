import { mkdirSync, writeFileSync } from "node:fs";

// A one-line performance review, written by the houseplant: lovingly
// unimpressed, and still growing in spite of everything. Gate: 1-199 chars.
const SENTENCE =
  "You water me when you remember I exist, which is exactly how often you water your own dreams — and yet, somehow, I am still growing.";

const MAX = 199;

function fail(reason) {
  console.error("error: " + reason);
  process.exit(1);
}

if (SENTENCE.trim().length === 0) fail("line must not be blank");
if (SENTENCE.length > MAX) fail("line must be 1 to " + MAX + " characters, got " + SENTENCE.length);
if (SENTENCE.indexOf("\n") >= 0 || SENTENCE.indexOf("\r") >= 0) fail("line must be exactly one line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(SENTENCE);
