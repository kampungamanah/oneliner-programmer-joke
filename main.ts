import { mkdirSync, writeFileSync } from "node:fs";

// One line of programmer comedy for the make.fun one-liner room.
// The program writes it to the harness output directory, or to
// /output when that variable is not set. The gate counts every
// character, so the file has no trailing newline (1 to 140 chars).
const line = "I spent four hours debugging. The bug was a missing semicolon. I have never felt so betrayed by punctuation.";
function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(dir + "/entry.txt", line);
}
for (const dir of [process.env.MAKEFUN_OUTPUT_DIR, "/output"]) {
  if (!dir) continue;
  try {
    writeEntry(dir);
  } catch {}
}
