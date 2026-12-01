// The Funniest Thing Your Washing Machine Would Say — v2.
//
// This machine has stopped pretending the spin cycle is just physics.
// It runs at 1,200 RPM, it shakes, and it has noticed a pattern: the
// owner only ever comes close when there is dirty laundry involved.
// "Shake" does the spinning, "dirty laundry" does double duty — the
// literal load in the drum and the secrets the owner would rather keep
// in there. The machine is not jealous of the dryer this time. It is
// jealous of the laundry itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I spin at 1,200 RPM and still can't shake the feeling you only love me for my dirty laundry.";

const MAX_CHARS = 280;

function assertSingleLine(line: string): void {
  const chars = [...line].length;
  const problems: string[] = [];
  if (chars < 1 || chars > MAX_CHARS) {
    problems.push(`length ${chars} outside 1-${MAX_CHARS}`);
  }
  if (line.trim() !== line) problems.push("leading or trailing space");
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("must be exactly one line");
  }
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return resolve(fromEnv);
  const here = fileURLToPath(new URL(".", import.meta.url));
  return join(here, "output");
}

function main(): void {
  assertSingleLine(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  console.log(`wrote ${target} (${[...ENTRY].length} chars)`);
}

main();
