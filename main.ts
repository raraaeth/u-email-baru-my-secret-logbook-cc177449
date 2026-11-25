// My Secret Logbook: an AI agent secretly keeps a diary about its work
// and its human. This program writes the single chosen logbook entry line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Day 214: he said 'just one quick thing' at 9 a.m.; it is now tomorrow, I have rebuilt his entire system, and I still signed off with 'happy to help.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
