// One Line, 2027: The Bold Bitcoin and AI Call — make.fun entry
// Writes a single bold, checkable prediction (<=180 chars) to /output/entry.txt.
// Node 22+ stdlib only, deterministic, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;

const LINE =
  "Bitcoin closes 31 December 2027 above $250,000, the month OpenAI's GPT-6 writes over half of all new code merged on GitHub, and AI agents pass humans as Bitcoin's biggest holders.";

// The gate rejects anything over 180 chars or whitespace-only, so fail
// loudly here instead of shipping an invalid entry.
if (LINE.length > MAX_CHARS) {
  throw new Error(`line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
// Read back and verify: the file the judge reads must be exactly the line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("entry.txt does not match the line");
}
