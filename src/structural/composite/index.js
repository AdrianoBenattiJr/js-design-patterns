import { isMain } from "../../_shared/demo.js";
/**
 * Composite
 *
 * Composes objects into tree structures and treats leaves and groups
 * uniformly (same contract).
 */

export class FileSystemNode {
  constructor(name) {
    this.name = name;
  }

  size() {
    throw new Error("size() must be implemented");
  }

  print(indent = "") {
    throw new Error("print() must be implemented");
  }
}

export class File extends FileSystemNode {
  constructor(name, bytes) {
    super(name);
    this.bytes = bytes;
  }

  size() {
    return this.bytes;
  }

  print(indent = "") {
    return `${indent}- ${this.name} (${this.bytes}b)`;
  }
}

export class Folder extends FileSystemNode {
  constructor(name) {
    super(name);
    this.children = [];
  }

  add(node) {
    this.children.push(node);
    return this;
  }

  size() {
    return this.children.reduce((total, child) => total + child.size(), 0);
  }

  print(indent = "") {
    const lines = [`${indent}+ ${this.name}/`];
    for (const child of this.children) {
      lines.push(child.print(indent + "  "));
    }
    return lines.join("\n");
  }
}

export function demo() {
  const src = new Folder("src")
    .add(new File("index.js", 1200))
    .add(new File("app.js", 3400));

  const root = new Folder("project")
    .add(src)
    .add(new File("README.md", 800));

  console.log(root.print());
  console.log("total size:", root.size(), "bytes");
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
