import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I just spun at 1400 RPM for forty-five minutes and you're calling me dramatic when I beep three times?";

// The entry is a single fixed line (102 chars): the washer snaps back at
// being called dramatic after a 1400 RPM spin and its triple beep. The
// program takes no input and makes no network calls, so the output can
// never drift from the chosen joke.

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
