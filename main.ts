// Rice Cooker — What Your Rice Cooker Has Been Waiting to Say
// Writes the single entry line to the output directory.
// The grader mounts /output as a volume, so this never deletes it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

// The line, in the rice cooker's own voice: a patient machine with a long
// memory, finally saying the thing it has held in for years.
const ENTRY =
  "Four years I've clicked warm for you, and you still lift my lid like I might have made something else. It's rice, love. It was always rice.";

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(dir, "entry.txt")}`);
