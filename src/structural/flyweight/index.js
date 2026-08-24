import { isMain } from "../../_shared/demo.js";
/**
 * Flyweight
 *
 * Shares intrinsic state (immutable, common) among many objects
 * to reduce memory use. Extrinsic state is passed into the operation.
 */

export class TreeType {
  constructor(name, color, texture) {
    this.name = name;
    this.color = color;
    this.texture = texture;
  }

  draw(x, y) {
    return `drew ${this.name} (${this.color}/${this.texture}) at (${x}, ${y})`;
  }
}

export class TreeFactory {
  constructor() {
    this.types = new Map();
  }

  getType(name, color, texture) {
    const key = `${name}:${color}:${texture}`;
    if (!this.types.has(key)) {
      this.types.set(key, new TreeType(name, color, texture));
    }
    return this.types.get(key);
  }
}

export class Tree {
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.type = type;
  }

  draw() {
    return this.type.draw(this.x, this.y);
  }
}

export function demo() {
  const factory = new TreeFactory();
  const forest = [
    new Tree(1, 2, factory.getType("pine", "green", "needles")),
    new Tree(4, 8, factory.getType("pine", "green", "needles")),
    new Tree(10, 3, factory.getType("oak", "brown", "leaves")),
    new Tree(12, 9, factory.getType("pine", "green", "needles")),
  ];

  forest.forEach((tree) => console.log(tree.draw()));
  console.log("trees:", forest.length);
  console.log("shared types:", factory.types.size);
  console.log("same type instance?", forest[0].type === forest[1].type);
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
