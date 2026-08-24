import { isMain } from "../../_shared/demo.js";
/**
 * Mediator
 *
 * Centralizes communication between objects (colleagues).
 * They do not know each other: they only talk to the mediator.
 */

export class ChatRoom {
  constructor() {
    this.users = new Map();
  }

  join(user) {
    this.users.set(user.name, user);
    user.room = this;
    this.broadcast("system", `${user.name} joined`);
  }

  send(from, message, to = null) {
    if (to) {
      this.users.get(to)?.receive(from, `(private) ${message}`);
      return;
    }
    this.broadcast(from, message);
  }

  broadcast(from, message) {
    for (const user of this.users.values()) {
      if (user.name !== from) {
        user.receive(from, message);
      }
    }
  }
}

export class User {
  constructor(name) {
    this.name = name;
    this.inbox = [];
  }

  send(message, to) {
    this.room.send(this.name, message, to);
  }

  receive(from, message) {
    this.inbox.push(`${from}: ${message}`);
  }
}

export function demo() {
  const room = new ChatRoom();
  const ana = new User("Ana");
  const bruno = new User("Bruno");
  const kyle = new User("Kyle");

  room.join(ana);
  room.join(bruno);
  room.join(kyle);

  ana.send("hey team");
  bruno.send("let's align the deploy", "Ana");

  console.log("inbox Ana:", ana.inbox);
  console.log("inbox Bruno:", bruno.inbox);
  console.log("inbox Kyle:", kyle.inbox);
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
