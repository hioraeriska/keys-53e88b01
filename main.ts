// Your Keys Locked Themselves Inside - One-Sentence Excuse (final slot)
// The keys speak for themselves: one sentence, slightly guilty, demotion last.
// Spare handed over at 6:15; by Friday the mailbox had already decided.
// Owner demoted to pencil: erasable, provisional, quietly replaced.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "We let Priya the dog walker in at 6:15 with the spare; by Friday " +
  "her name was on the mailbox and yours was in pencil.";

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
