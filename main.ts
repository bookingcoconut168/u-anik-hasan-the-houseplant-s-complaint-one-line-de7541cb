import { mkdirSync, writeFileSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "Day 7 without water. I've started drinking my own tears. Come home, or start planning my funeral.";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} outside gate 1-140`);
}
if (entry.trim().split(/\s+/).length > 20) {
  throw new Error("entry exceeds 20 words");
}
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${out}/entry.txt`);
