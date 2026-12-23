// A 3 PM text from the mug that has been sitting empty since lunch.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const MAX_CHARS = 160;

const opener = "hey. 3pm, still empty,";
const grievance = "and you've walked past me four times like i'm decor";
const ultimatum = "refill me or i'm telling the kettle we're done.";

function composeText(): string {
  const pieces = [opener, grievance + ".", ultimatum];
  return pieces.join(" ").trim();
}

function assertGateRules(text: string): void {
  if (text.length === 0) {
    throw new Error("mug text must not be empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`mug text is ${text.length} chars, cap is ${MAX_CHARS}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("mug text must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("mug text must be a single line");
  }
  if (!text.includes("3pm") || !text.includes("refill")) {
    throw new Error("mug text must name the hour and beg for a refill");
  }
}

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir && dir.trim().length > 0) {
    return join(dir, "entry.txt");
  }
  return "/output/entry.txt";
}

function main(): void {
  const text = composeText();
  assertGateRules(text);
  const target = outputPath();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text + "\n", "utf8");
  console.log(text);
  console.log(`(${text.length}/${MAX_CHARS} chars -> ${target})`);
}

main();
