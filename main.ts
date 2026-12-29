// Your Alarm Clock Went on Strike - One-Sentence Excuse
// Writes the alarm clock's one-sentence excuse to entry.txt
// in the output directory the grader provides.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const note =
  "The clock kept its side of the bargain at 6:30; " +
  "the sleeper renegotiated until 7:15.";
const excuse =
  "You set me for 6:30, snoozed till 7:15, and somehow I'm the unreliable one.";
void note;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, excuse + "\n", "utf8");
chmodSync(outFile, 0o644);
