// One Line, 2027 — entry program (Node 22 stdlib only).
// Writes one bold, checkable 2027 prediction to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "In 2027 gold passes $5,000 an ounce, and the same analysts who called it a relic will rename it 'the original Bitcoin'.";

// Gate first: the sealed scorer wants UTF-8 text of 1 to 200 characters,
// not only white space. Refuse to write anything that fails it, so a bad
// constant can never reach the grader — the check runs before any write,
// and the program exits without creating the output file.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// File only, never the directory: the grader reads /output as another user.
chmodSync(outPath, 0o644);
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
