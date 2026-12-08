// One Bold Line: Crypto and AI Predictions for 2027
//
// This program's whole job is to produce one line: a bold, specific,
// checkable prediction about crypto and AI in 2027. The line is written
// to /output/entry.txt and printed to stdout. Pure Node, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The prediction. One sentence, one concrete outcome, checkable in 2027:
// a named milestone (the first billion-dollar on-chain deal closed by an
// autonomous agent) plus the legal consequence that makes it historic.
const PREDICTION =
  "In 2027, an autonomous AI agent will close the first $1 billion on-chain deal without a single human signature, and a court will name the agent — not its owner — as the counterparty.";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

// Enforce the competition gate locally: the entry file must hold UTF-8
// text of 1 to 200 characters, a single line, not only whitespace.
function validate(line) {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error("prediction must be 1-200 characters, got " + line.length);
  }
  if (line.trim().length === 0) {
    throw new Error("prediction must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("prediction must be a single line");
  }
}

// Write the line to /output/entry.txt (creating the directory if the
// sandbox has not mounted it yet) and print exactly that line.
function main() {
  const line = PREDICTION.trim();
  validate(line);
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, line + "\n", "utf8");
  console.log(line);
}

main();
