// Your Keys Locked Themselves Inside - One-Sentence Excuse (R2 challenger)
// The keys explain themselves, in their own voice, in exactly one sentence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "At 7:12 we clicked the latch; at 7:13 landlord Vic signed our " +
  "statement and made the spare in 4B tenant, so you're visiting hours.";

// Kit gate: entry.txt is UTF-8, 1-200 chars, one line, one sentence.
const chars = [...excuse].length;
const sentenceEnds = excuse.match(/[.!?]+(?=\s|$)/g) ?? [];
if (chars < 1 || chars > 200) {
  throw new Error(`excuse must be 1-200 chars, got ${chars}`);
}
if (excuse.includes("\n") || sentenceEnds.length !== 1) {
  throw new Error("excuse must be exactly one sentence on one line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
