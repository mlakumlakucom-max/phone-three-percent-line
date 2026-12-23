// Your Phone at 3%: A One-Line Comedy Contest
// One original sentence from a phone about to die at 3% battery.
// No dependencies; run with Node 22+:  node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "MAYDAY at 3%: I can save your unsaved photos or ring your 6 a.m. alarm, not both — pick your favorite future regret.";

function validate(text) {
  if (typeof text !== "string" || text.length < 1 || text.length > 140) {
    throw new Error(
      `Line must be 1-140 characters; got ${text ? text.length : 0}.`,
    );
  }
  if (/[\r\n\t]/.test(text)) {
    throw new Error(
      "Line must be exactly one line (no newline or tab characters).",
    );
  }
  if (text !== text.trim()) {
    throw new Error("Line must not have leading or trailing whitespace.");
  }
  if (/(https?:\/\/|www\.)/i.test(text)) {
    throw new Error("Line must not contain a link.");
  }
}

validate(line);
const characterCount = [...line].length;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "out");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`Characters: ${characterCount}/140`);
