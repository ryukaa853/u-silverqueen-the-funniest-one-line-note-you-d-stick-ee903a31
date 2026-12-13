// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
//
// Chosen line: a small confession left where the victim will find it
// before stepping into a cold shower. The guilt is specific (the last
// hot water), the peace offering is already made (hot coffee, a warm
// towel), and the landing asks for love rather than forgiveness —
// affectionate, dry, and readable in one glance at the mirror.

import { mkdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NOTE =
  "I used the last hot water. Coffee's hot, towel's warm — please still love me.";

// Gate checks: exactly one line, 1-140 characters, no surrounding space,
// and not only whitespace. Fail loudly rather than write a bad entry.
if (NOTE.includes("\n") || NOTE.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (NOTE.length < 1 || NOTE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${NOTE.length}`);
}
if (NOTE !== NOTE.trim()) {
  throw new Error("entry must not have leading or trailing space");
}
if (NOTE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (NOTE.includes("  ")) {
  throw new Error("entry must not contain double spaces");
}
// Reject tabs and other C0/C1 control characters: they render
// unpredictably and have no place in a one-line mirror note.
for (const ch of NOTE) {
  const code = ch.codePointAt(0) ?? 0;
  if (code < 0x20 || (code >= 0x7f && code <= 0x9f)) {
    throw new Error(
      `entry must not contain control character U+${code.toString(16).toUpperCase().padStart(4, "0")}`,
    );
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
// Atomic write: stage the note in a temp file in the same directory,
// then rename it over entry.txt. A crash mid-write can only leave the
// temp file behind, never a truncated entry; the pid suffix keeps
// concurrent runs from staging over each other.
const tempPath = join(outputDir, `.entry.txt.tmp-${process.pid}`);
try {
  writeFileSync(tempPath, NOTE, "utf-8");
  renameSync(tempPath, entryPath);
} catch (err) {
  rmSync(tempPath, { force: true });
  throw err;
}

console.log(`Wrote ${NOTE.length} characters to ${entryPath}`);
console.log(NOTE);
