// The Daily Solana Research Formula — one-line entry for make.fun.
// Writes the formula to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Entry: 401 characters, within the 600-character cap in RULES.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "DAILY SOLANA LOOP: 1) Pull price, volume and funding from 3 feeds; flag moves >3% vs 7-day median. 2) Scan on-chain: new token mints, whale wallets, DEX inflows. 3) Score sentiment from 2 sources; ignore single-source spikes. 4) Act only when price + on-chain + sentiment agree; else watchlist. 5) Alert once per signal with reason, size and invalidation level; never repeat an alert without new data.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
