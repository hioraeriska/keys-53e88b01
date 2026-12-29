// Your Keys Locked Themselves Inside - One-Sentence Excuse
// Writes the keys' one-sentence excuse to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "You left us in the ignition twice this week, so we had the landlord " +
  "rekey the door; you're the spare now.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
