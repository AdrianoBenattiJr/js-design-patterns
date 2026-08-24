import { isMain } from "../../_shared/demo.js";
/**
 * Visitor
 *
 * Adds new operations to an object structure without changing those classes.
 * The structure accepts the visitor; the visitor knows what to do
 * with each concrete type (double dispatch).
 */

export class Circle {
  constructor(radius) {
    this.radius = radius;
  }

  accept(visitor) {
    return visitor.visitCircle(this);
  }
}

export class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  accept(visitor) {
    return visitor.visitRectangle(this);
  }
}

export class AreaVisitor {
  visitCircle(circle) {
    return Math.PI * circle.radius ** 2;
  }

  visitRectangle(rectangle) {
    return rectangle.width * rectangle.height;
  }
}

export class SvgVisitor {
  visitCircle(circle) {
    return `<circle r="${circle.radius}" />`;
  }

  visitRectangle(rectangle) {
    return `<rect width="${rectangle.width}" height="${rectangle.height}" />`;
  }
}

export function demo() {
  const shapes = [new Circle(3), new Rectangle(4, 5)];
  const area = new AreaVisitor();
  const svg = new SvgVisitor();

  for (const shape of shapes) {
    console.log(shape.constructor.name, "area ≈", shape.accept(area).toFixed(2));
    console.log("svg:", shape.accept(svg));
  }
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
