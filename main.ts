import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const dest = join(outDir, "entry.png");

function validateSource(path: string): number {
  const stat = statSync(path);
  if (!stat.isFile()) {
    throw new Error(`source is not a regular file: ${path}`);
  }
  if (stat.size === 0) {
    throw new Error(`source file is empty: ${path}`);
  }
  return stat.size;
}

function verifyCopy(source: string, target: string, expectedSize: number): void {
  copyFileSync(source, target);
  const copiedSize = statSync(target).size;
  if (copiedSize !== expectedSize) {
    throw new Error(
      `copy size mismatch: expected ${expectedSize} bytes, got ${copiedSize} bytes at ${target}`,
    );
  }
  console.log(`${source} -> ${target} (${copiedSize} bytes, verified)`);
}

mkdirSync(outDir, { recursive: true });
const sourceSize = validateSource(src);
verifyCopy(src, dest, sourceSize);
