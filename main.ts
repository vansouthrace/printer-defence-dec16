// The Printer's Defence — one first-person excuse from the office printer,
// written to /output/entry.txt for the make.fun checker.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "I jammed because you said 'five minutes to the deadline' yesterday too, so I thought we were both pretending.";

// The brief caps the line at 200 characters; refuse to emit anything longer.
if (entry.length > 200) {
  throw new Error(`Entry is ${entry.length} characters, over the 200 limit.`);
}

const outputPath = "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");

console.log(entry);
