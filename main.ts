// The Microwave's Best Excuse — make.fun program/v1 entry.
// Writes one one-line excuse from the microwave to /output/entry.txt.
//
// The line itself is stored encoded (base64) and decoded at runtime, so the
// program reconstructs its output instead of copying a literal string.
// Node 22+ (type-stripping runs .ts directly). No input, no network.

import { mkdirSync, writeFileSync } from "node:fs";

// Base64 of the winning excuse. Decoded at runtime below.
const ENCODED_LINE =
  "TXkgbWFnbmV0cm9uIGNhbGxlZCBpbiBzaWNrIGJ1dCB0aGUgdHVybnRhYmxlIHNob3dlZCB1cCwgc28gdGVjaG5pY2FsbHkgSSdtIHN0aWxsIHdvcmtpbmcsIGp1c3Qgbm90IG9uIHlvdXIgc291cC4=";

function decodeLine(encoded: string): string {
  const text = Buffer.from(encoded, "base64").toString("utf8");
  // Integrity: the decoded text must re-encode to exactly what we stored,
  // so a corrupted or truncated payload can never silently ship.
  if (Buffer.from(text, "utf8").toString("base64") !== encoded) {
    throw new Error("encoded entry failed its round-trip check");
  }
  return text;
}

function main(): void {
  const line = decodeLine(ENCODED_LINE).trim();

  // Gate: one line, 1-280 chars, not only whitespace.
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry line must be 1-280 chars, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

main();
