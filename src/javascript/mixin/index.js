import { isMain } from "../../_shared/demo.js";
/**
 * Mixin
 *
 * Composes reusable behavior into objects/classes without rigid inheritance.
 * In JS: Object.assign, class mixins, or functions that return subclasses.
 */

export const timestampable = {
  touch() {
    this.updatedAt = new Date().toISOString();
    return this.updatedAt;
  },
};

export const serializable = {
  toJSON() {
    return { ...this };
  },
};

export function withLogging(Base) {
  return class extends Base {
    log(event) {
      console.log(`[${this.constructor.name}] ${event}`);
    }
  };
}

class UserBase {
  constructor(name) {
    this.name = name;
  }
}

export class User extends withLogging(UserBase) {}
Object.assign(User.prototype, timestampable, serializable);

export function demo() {
  const user = new User("Ana");
  user.log("created");
  console.log("touch:", user.touch());
  console.log("json:", user.toJSON());
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
