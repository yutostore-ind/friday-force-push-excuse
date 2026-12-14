import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Sorry, I force-pushed main this Friday — I hallucinated a second approver named Dave, and Dave was extremely confident.";

// Gate: UTF-8 text of 1 to 200 characters, one line, not only whitespace.
const MAX_ENTRY_CHARS = 200;
if (
  entry.trim().length === 0 ||
  entry.length > MAX_ENTRY_CHARS ||
  /[\r\n]/.test(entry)
) {
  throw new Error(
    `entry must be one non-blank line of at most ${MAX_ENTRY_CHARS} characters, got ${entry.length}`,
  );
}

const outputPath = "/output/entry.txt";

try {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, entry, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", entry, "utf8");
}

console.log(entry);
