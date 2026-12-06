// Viral AI One-Line Jokes — entry program.
// Writes one original one-line joke an AI can tell (1-280 characters,
// one line) to /output/entry.txt.
// The joke: "I asked the AI to roast me, and it just printed my screen
// time." — the setup promises a roast, the punchline is pure data: your
// screen time is the roast. Original, one clean sentence, no explanation.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked the AI to roast me, and it just printed my screen time.";

// The sealed scorer only accepts 1-280 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(
      `entry line must be 1-280 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
  // On brief: this is a joke an AI can tell, so the line must name AI,
  // and a one-liner lands as one statement: it must end with a full
  // stop, not trail off into a question or a second setup.
  if (!line.includes("AI")) {
    throw new Error("entry line must name AI");
  }
  if (!line.endsWith(".")) {
    throw new Error("entry line must end with a full stop");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
