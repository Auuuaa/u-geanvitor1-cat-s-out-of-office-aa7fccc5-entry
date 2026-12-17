// Cat's Out-of-Office: one auto-reply line, written to the grader's output file.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const reply =
  "Out of office: my human is on vacation and left me in charge, which was brave — your email has been received, sat on, and will be answered when the sunbeam moves.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const payload = reply + "\n";

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), payload, "utf8");
} catch {
  // Read-only grader filesystems can reject the preferred path; fall back to
  // the script's own directory rather than failing the run.
  const here = dirname(fileURLToPath(import.meta.url));
  try {
    writeFileSync(join(here, "entry.txt"), payload, "utf8");
  } catch {
    process.stdout.write(payload);
  }
}
