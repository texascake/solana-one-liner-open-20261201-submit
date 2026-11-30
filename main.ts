// The Solana One-Liner Open — entry program (Node 22, stdlib only).
// Writes one line of copy pitching Solana to /output/entry.txt.
// The line: 91 characters, plain words, no coin / price / return pitch.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Send money to anyone, anywhere, in under a second \u2014 for less than a cent. That's Solana.";

// The gate allows 1–200 characters: fail loudly rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
