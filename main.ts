import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// All paths are resolved relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));

const EXCUSE =
  "My printer never breaks, it waits — it saves its one death for the page I can't reprint, retype, or talk my way out of.";

function main(): void {
  // Sanity-check the entry rule: one line, 1-160 chars, not only whitespace.
  const line = EXCUSE.trim();
  if (line.length < 1 || line.length > 160 || line.includes("\n")) {
    throw new Error(`Excuse must be one line of 1-160 chars, got ${line.length}`);
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  // Write exactly the line, no trailing newline, so the file is the entry.
  writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
  // scriptDir is kept as the anchor for any future entry file lookups.
  void scriptDir;
}

main();
