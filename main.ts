import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One-line tagline for Nightshift, the agent that measures the real x402 payments economy on-chain.
const line =
  "Nightshift counts every x402 agent payment on-chain and publishes the real numbers, corrections included.";

const folder = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(folder, "out");
const targetFile = join(targetDir, "entry.txt");

mkdirSync(targetDir, { recursive: true });
writeFileSync(targetFile, line, "utf8");
console.log(`wrote entry.txt (${"line"}.length} chars)`);
