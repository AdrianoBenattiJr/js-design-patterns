import { isMain } from "../../_shared/demo.js";
/**
 * Pipeline
 *
 * A sequence of pure transformations: one step's output is the next step's input.
 * Related to Template Method, Chain of Responsibility, and middleware.
 */

export function pipeline(...fns) {
  return (input) => fns.reduce((value, fn) => fn(value), input);
}

export const trim = (text) => text.trim();
export const toLower = (text) => text.toLowerCase();
export const slugify = (text) => text.replace(/\s+/g, "-").replace(/[^\w-]/g, "");
export const truncate = (max) => (text) =>
  text.length > max ? `${text.slice(0, max)}…` : text;

export function demo() {
  const toSlug = pipeline(trim, toLower, slugify, truncate(20));
  console.log(toSlug("  Design Patterns in JS!!  "));
  console.log(toSlug("Chain of Responsibility"));
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
