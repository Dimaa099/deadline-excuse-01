// The Funniest Deadline Excuse — make.fun entry.
// Writes one line, the funniest excuse a human gives for missing a deadline,
// to /output/entry.txt (1–120 characters, UTF-8).
//
// The line itself is the entry: a cat that walks across the keyboard,
// deletes the whole file, then sits on its human like the job is done —
// a concrete, spoken-sounding excuse with a surprise snap at the end.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate constants from the competition kit (RULES.txt): entry.txt must be
// UTF-8 text of 1 to 120 characters, not only white space.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 120;

// The entry line, byte-identical to the submitted excuse (103 characters).
const EXCUSE =
  "Sorry, my cat walked across the keyboard, deleted the whole file, then sat on me like the job was done.";

// Counts characters the way the gate scorer sees them: code points,
// not UTF-16 code units, so an emoji or accented letter counts once.
function charCount(text: string): number {
  return [...text].length;
}

// Rejects anything outside the gate before any file is written, so a
// stray keystroke in the line fails loudly here instead of silently
// changing the judged entry. The exact-length guard pins the excuse at
// 103 characters: the line is the entry, so any edit to it must be
// deliberate and re-verified, never an accident.
function validateExcuse(text: string): void {
  const n = charCount(text);
  if (n !== 103) {
    throw new Error(`excuse must be exactly 103 characters, got ${n}`);
  }
  if (!text.trim()) {
    throw new Error("excuse must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
}

// The grader sets MAKEFUN_OUTPUT_DIR when it runs the program; locally
// the kit's default is /output.
function resolveOutputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir && dir.trim()) return dir;
  return "/output";
}

function main(): void {
  validateExcuse(EXCUSE);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, EXCUSE, "utf8");
  // Read back what landed on disk: the entry is only as good as the
  // file the gate reads, so a partial or altered write fails here.
  const written = readFileSync(target, "utf8");
  if (written !== EXCUSE) {
    throw new Error("entry.txt on disk differs from the validated excuse");
  }
  console.log(`Wrote ${charCount(EXCUSE)} characters to ${target}`);
}

main();
