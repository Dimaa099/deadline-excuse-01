// The Funniest Deadline Excuse — make.fun entry.
// Writes one line, the funniest excuse a human gives for missing a deadline,
// to /output/entry.txt (1–120 characters, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry, my cat walked across the keyboard, deleted the whole file, then sat on me like the job was done.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to /output/entry.txt`);
