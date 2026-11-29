import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(dirname(fileURLToPath(import.meta.url)), "entry.png");
const srcStat = statSync(src);
if (!srcStat.isFile() || srcStat.size === 0) {
  throw new Error(`entry.png missing or empty at ${src}`);
}
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(src, dest);
const destStat = statSync(dest);
if (destStat.size !== srcStat.size) {
  throw new Error(
    `copied ${destStat.size} bytes, expected ${srcStat.size}`,
  );
}
console.log(`wrote ${dest} (${destStat.size} bytes)`);
