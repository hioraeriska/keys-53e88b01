// Your Keys Locked Themselves Inside - One-Sentence Excuse
// Writes the keys' one-sentence excuse to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "You left us in the ignition twice this week, so we had the landlord " +
  "rekey the door; you're the spare now.";

// Kit gate: entry.txt is UTF-8, 1-200 chars, exactly one sentence.
const chars = [...excuse].length;
if (chars < 1 || chars > 200 || excuse.includes("\n")) {
  throw new Error(`excuse must be 1-200 chars on one line, got ${chars}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
