// Verifies the entry locally: single line, 1-160 chars, not only whitespace.
import { readFileSync } from "node:fs";

const entry = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();
const problems = [];
if (entry.length < 1 || entry.length > 160) problems.push(`length ${entry.length}, need 1-160`);
if (entry.includes("\n")) problems.push("must be a single line");
if (!/\S/.test(entry)) problems.push("only whitespace");
if (problems.length) {
  console.error("FAIL:", problems.join("; "));
  process.exit(1);
}
console.log(`OK: ${entry.length} chars — ${entry}`);
