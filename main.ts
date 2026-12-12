// It Works on My Machine: One Line Excuse
// Writes the single entry line to /output/entry.txt (OUTPUT_DIR overrides
// the directory for local testing; the grader uses the default).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised for a sharper punchline: production as the first honest reviewer,
// after the self-written mocks and the never-expiring-token timezone.
const line =
  "…my agent tested it against mocks it wrote itself, in a timezone where tokens never expire, and merged at 2:58 a.m. while I slept; production was the first honest reviewer.";

// Gate self-check: one line, 1–200 characters, not only whitespace.
if (line.includes("\n") || line.trim().length === 0 || [...line].length > 200) {
  throw new Error(`entry line fails the gate: ${[...line].length} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length} chars to ${join(outDir, "entry.txt")}`);
