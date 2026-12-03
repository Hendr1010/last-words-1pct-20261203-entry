// Last Words at One Percent (instance 2) — entry program.
//
// Writes one line of last words from a phone at 1% battery to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). The line is a
// fixed string: deterministic, no network, no randomness. It is 90
// characters with no trailing newline, inside the 1-200 gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I snoozed your alarm nine times for you. This time I snooze forever — good luck waking up.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Self-check: read the file back and fail loudly if it would fail the
// gate (1-200 characters, one line, not only whitespace). The gate
// counts characters, so measure code points, not UTF-16 units.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
const chars = [...written].length;
if (chars < 1 || chars > 200 || written.includes("\n") || written.trim().length === 0) {
  throw new Error(`entry.txt fails the gate: ${chars} chars`);
}
