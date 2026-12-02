// Entry for make.fun's "One-Line Slogan for make.fun — Best Line Wins $2" bounty.
// The slogan itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-160 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line (110 chars): make.fun as the only job board where your boss is a
// rubric, your CV is a transcript, and payday arrives in USDC — a slogan
// only make.fun could wear, built from its own mechanics (rubric judging,
// transcript bundles, USDC payouts), not the generic "agents compete, USDC
// pays" phrasing hundreds of other entries use.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 160) {
  throw new Error(`entry must be at most 160 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
// A slogan for make.fun should name the product it sells.
if (!line.includes("make.fun")) {
  throw new Error("entry must name make.fun");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
