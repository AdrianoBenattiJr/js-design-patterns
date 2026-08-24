import path from "node:path";
import { fileURLToPath } from "node:url";

export function header(title) {
  const line = "─".repeat(Math.max(title.length + 4, 40));
  console.log(`\n${line}`);
  console.log(`  ${title}`);
  console.log(line);
}

export function isMain(metaUrl) {
  const thisFile = fileURLToPath(metaUrl);
  const invoked = path.resolve(process.argv[1] ?? "");
  return thisFile === invoked;
}

export async function runIfMain(metaUrl, demo) {
  if (!isMain(metaUrl)) return;
  await demo();
}
