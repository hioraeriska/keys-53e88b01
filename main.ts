// A spare key has a way of quietly changing who belongs here.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "We let Priya the dog walker in at 6:15 with the spare; by Friday her name was on the mailbox and yours was in pencil.";

// Keep the excuse inside the brief: brief, but not a fragment.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} is outside 1-200 characters`);
}

// One physical line only; a stray newline would spoil the gag.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must stay on a single line");
}

// Exactly one sentence-ending mark, parked at the very end.
const enders = line.match(/[.!?]/g) ?? [];
if (enders.length !== 1 || !line.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

// No padding at either edge; the pencil line should land clean.
if (line !== line.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
// Make the folder if the runner has not, then drop the line in.
// Nothing here deletes anything; the output folder is not ours to clear.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

// A tiny receipt in the log, so a silent run still says what it shipped.
console.log(`entry.txt written (${Buffer.byteLength(line, "utf8")} bytes)`);
