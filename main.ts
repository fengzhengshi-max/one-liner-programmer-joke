import { mkdirSync, writeFileSync } from "node:fs";

// make.fun one-liner entry: writes the entry text verbatim to /output/entry.txt.
// Node 22+, no dependencies, no network, deterministic output.
// The entry is written exactly as-is, with no trailing newline appended.
const entry =
  "The bug only happens in production — convenient, since that's where I do all my testing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
