// Nightshift Tagline Contest — entry program.
//
// Writes the single tagline to /output/entry.txt for the sealed gate scorer.
// No network, no secrets, no reads outside this repository. Deterministic:
// the same tagline on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift counts the real x402 agent-payments economy on-chain — and corrects itself in public.";

// Fail early if the entry would breach the contest limits, instead of writing a doomed file.
function ensureTaglineFitsGate(value) {
  const visibleLength = value.trim().length;
  if (visibleLength === 0 || value.length > 100) {
    throw new Error("Tagline rejected by gate check: must hold 1 to 100 characters with real content.");
  }
}

ensureTaglineFitsGate(TAGLINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
