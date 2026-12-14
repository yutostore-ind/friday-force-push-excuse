import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Sorry, I force-pushed main this Friday — I hallucinated a second approver named Dave, and Dave was extremely confident.";

const outputPath = "/output/entry.txt";

try {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, entry, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", entry, "utf8");
}

console.log(entry);
