import { readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { header } from "../src/_shared/demo.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(root, "src");

async function findPatterns(dir, acc = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name.startsWith("_")) continue;
      await findPatterns(full, acc);
    } else if (entry.name === "index.js") {
      const rel = path.relative(src, path.dirname(full));
      const [category, name] = rel.split(path.sep);
      acc.push({ category, name, file: full });
    }
  }
  return acc.sort((a, b) => a.file.localeCompare(b.file));
}

async function main() {
  const patterns = await findPatterns(src);
  const only = process.argv[2];

  if (only === "--list") {
    for (const pattern of patterns) {
      console.log(`${pattern.category}/${pattern.name}`);
    }
    console.log(`\n${patterns.length} patterns`);
    return;
  }

  const selected = only
    ? patterns.filter((pattern) => `${pattern.category}/${pattern.name}`.includes(only))
    : patterns;

  if (!selected.length) {
    console.error(`no pattern found for: ${only}`);
    process.exitCode = 1;
    return;
  }

  let failed = 0;
  for (const pattern of selected) {
    header(`${pattern.category} / ${pattern.name}`);
    try {
      const mod = await import(pathToFileURL(pattern.file).href);
      if (typeof mod.demo !== "function") {
        throw new Error("missing demo() export");
      }
      await mod.demo();
    } catch (error) {
      failed += 1;
      console.error("FAILED:", error.message);
    }
  }

  console.log(`\n${"─".repeat(40)}`);
  console.log(`ran: ${selected.length} | failed: ${failed}`);
  if (failed) process.exitCode = 1;
}

main();
