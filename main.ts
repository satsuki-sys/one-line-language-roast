// The roast targets Go's famously repetitive error handling.
import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Language Roast: a single line roasting Go's error handling.
const line =
  'Go: half your program is "if err != nil", and the other half is pretending that is a design choice.';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
