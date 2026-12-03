// Sorry About the API Bill — make.fun entry.
// Writes the coding agent's one-line message (1-140 chars, max 20 words)
// to entry.txt in the output directory. Deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Chosen candidate: the retry loop with no exit condition exited
// through the month's budget. It owns the burn in the agent's own
// vocabulary, names the damage and the fix, and lands the deadpan
// twist on the last three words.
const ENTRY =
  "I forgot the retry loop's exit condition, so it exited through " +
  "the month's budget. Fixed now. The budget isn't.";

// Gate guard: 1-140 characters and at most 20 words.
const line = ENTRY.replace(/\s+/g, " ").trim();
const words = line.split(" ").length;
if (line.length < 1 || line.length > 140 || words > 20) {
  throw new Error(`entry outside gate: ${line.length} chars, ${words} words`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
