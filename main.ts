// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
//
// Chosen line: a small confession left where the victim will find it
// before stepping into a cold shower. The guilt is specific (the last
// hot water), the peace offering is already made (hot coffee, a warm
// towel), and the landing asks for love rather than forgiveness —
// affectionate, dry, and readable in one glance at the mirror.

import { mkdirSync, writeFileSync } from "node:fs";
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

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), NOTE, "utf-8");

console.log(`Wrote ${NOTE.length} characters to ${join(outputDir, "entry.txt")}`);
console.log(NOTE);
