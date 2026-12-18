// Speed budget: fails when the built site grows past these limits. Run after `npm run build`.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { join } from "node:path";

const kb = (n) => Math.round(n / 102.4) / 10;
const files = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : [join(dir, f)]));
const all = files("dist");
const gz = (f) => gzipSync(readFileSync(f)).length;
const sum = (list) => list.reduce((n, f) => n + gz(f), 0);

const js = all.filter((f) => f.endsWith(".js") && f.includes("assets"));
const css = all.filter((f) => f.endsWith(".css"));
const biggestPhoto = Math.max(...all.filter((f) => f.endsWith(".webp")).map((f) => statSync(f).size));

const checks = [
  ["JavaScript (gzip)", sum(js), 100 * 1024],
  ["CSS (gzip)", sum(css), 20 * 1024],
  ["Largest photo", biggestPhoto, 250 * 1024],
];
let bad = 0;
for (const [name, size, max] of checks) {
  const ok = size <= max;
  if (!ok) bad++;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${kb(size)} KB (limit ${kb(max)} KB)`);
}
process.exit(bad ? 1 : 0);
