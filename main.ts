// One Line: The Funniest Excuse for Calling in Sick
// Writes a single-line excuse (1-160 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The joke, in one breath: the immune system quit first, the blanket
// seized power, and the employee got demoted to unpaid intern.
const excuse =
  "I can't come in: my immune system called in sick first, my blanket staged a coup, and I'm the unpaid intern trapped under new management.";

function validate(line: string): void {
  const chars = [...line].length; // count code points, not UTF-16 units
  if (chars < 1 || chars > 160) {
    throw new Error(`excuse must be 1-160 characters, got ${chars}`);
  }
  if (/[\r\n\t]/.test(line)) {
    throw new Error("excuse must be a single line without tabs");
  }
  if (line !== line.trim()) {
    throw new Error("excuse must not have leading or trailing whitespace");
  }
  if (/ {2,}/.test(line)) {
    throw new Error("excuse must not contain double spaces");
  }
}

validate(excuse);

const target = "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, excuse + "\n", "utf8");
} catch {
  // Fallback for sandboxes where /output is not writable.
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", excuse + "\n", "utf8");
}

console.log(`wrote ${[...excuse].length} characters`);
