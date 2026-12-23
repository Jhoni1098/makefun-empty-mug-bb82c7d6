// What Your Empty Mug Texts You at 3 PM
// A breakup text, because being picked up hopefully six times since
// nine is not a refill strategy. The mug has feelings and a deadline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised for the pause: "i haven't." is the deadpan beat that turns a
// complaint into a breakup text, and it sets up the ultimatum as the
// last-word payoff instead of burying it after the setup.
const TEXT =
  "we need to talk. it's 3pm, i'm your mug, i'm empty, and you keep picking me up hoping i've changed. i haven't. refill me or let me go.";

const MAX_CHARS = 160;

// Count Unicode code points, not UTF-16 code units, so the logged count
// matches the gate's 160-character cap even if the text gains an accent.
function charCount(text: string): number {
  return [...text].length;
}

function validate(text: string): number {
  if (text.trim().length === 0) {
    throw new Error("entry text must not be blank");
  }
  if (text !== text.trim()) {
    throw new Error("entry text must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry text must be a single line");
  }
  const count = charCount(text);
  if (count > MAX_CHARS) {
    throw new Error(`entry text is ${count} chars, over the ${MAX_CHARS} limit`);
  }
  return count;
}

function main(): void {
  const count = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, TEXT, "utf8");
  console.log(TEXT);
  console.log(`(${count}/${MAX_CHARS} characters) written to ${outPath}`);
}

main();
