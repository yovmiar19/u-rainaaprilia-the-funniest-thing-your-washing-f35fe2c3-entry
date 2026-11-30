import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I've been holding my breath underwater for thirty years and you never once asked how I'm doing.";

// The entry is a single fixed line: the program takes no input and makes
// no network calls, so the output can never drift from the chosen joke.

function main(): void {
  if (LINE.length < 1 || LINE.length > 280) {
    throw new Error(`entry must be 1-280 chars, got ${LINE.length}`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
