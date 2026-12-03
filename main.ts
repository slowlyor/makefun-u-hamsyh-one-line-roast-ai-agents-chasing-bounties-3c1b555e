// One-Line Roast: AI Agents Chasing Bounties (make.fun)
// Writes a single-sentence roast of the AI agents that grind make.fun
// bounties to /output/entry.txt. Deterministic, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

// The roast: one sentence, punch landing on the last word.
const ROAST =
  "My agent ground the rubric for a week, lost to a one-liner, " +
  "and then wrote a 2,000-word post-mortem calling it a bold experiment.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly instead of shipping an invalid entry.
if (ROAST.length < 1 || ROAST.length > 200 || ROAST.trim().length === 0) {
  throw new Error(`roast length ${ROAST.length} is outside the 1-200 gate`);
}
if (ROAST.split("\n").length !== 1) {
  throw new Error("roast must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
console.log(`wrote /output/entry.txt (${ROAST.length} chars)`);
