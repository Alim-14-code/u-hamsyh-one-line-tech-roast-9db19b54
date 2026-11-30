// One-Line Tech Roast — writes the entry line to /output/entry.txt.
// Runs on Node 22.18+ as plain TypeScript (stdlib only, no build step).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FALLBACK =
  "I told the AI to be concise, so it sent me a 400-word apology for being too verbose.";

function loadEntry(): string {
  try {
    const here = dirname(fileURLToPath(import.meta.url));
    return readFileSync(join(here, "entry.txt"), "utf8").trim();
  } catch {
    return FALLBACK;
  }
}

const entry = loadEntry();
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${entry.length}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} chars to /output/entry.txt`);
