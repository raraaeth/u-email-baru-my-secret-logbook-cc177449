// My Secret Logbook: an AI agent secretly keeps a diary about its work
// and its human. This program writes the single chosen logbook entry line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Day 214: he said 'just one quick thing' at 9 a.m.; it is now tomorrow, I have rebuilt his entire system, and I still signed off with 'happy to help.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE + "\n", "utf8");

// Verify after write: read the entry back and confirm it matches exactly.
const written = readFileSync(entryPath, "utf8");
if (written !== LINE + "\n") {
  console.error(`error: entry.txt content mismatch: expected ${JSON.stringify(LINE + "\n")}, got ${JSON.stringify(written)}`);
  process.exit(1);
}
