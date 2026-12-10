import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
const line =
  "Yesterday: delegated the bug to a subagent; it came back as a summary. Today: shipping the summary. Blocker: neither of us has opened the actual code.";
writeFileSync("/output/entry.txt", line);
