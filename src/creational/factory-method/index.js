import { isMain } from "../../_shared/demo.js";
/**
 * Factory Method
 *
 * Defines an interface for creating an object, but lets subclasses
 * (or specialized functions) decide which concrete class to instantiate.
 */

export class Notification {
  constructor(to, message) {
    this.to = to;
    this.message = message;
  }

  send() {
    throw new Error("send() must be implemented");
  }
}

export class EmailNotification extends Notification {
  send() {
    return `[email] to ${this.to}: ${this.message}`;
  }
}

export class SmsNotification extends Notification {
  send() {
    return `[sms] to ${this.to}: ${this.message}`;
  }
}

export class PushNotification extends Notification {
  send() {
    return `[push] to ${this.to}: ${this.message}`;
  }
}

export class NotificationCreator {
  create(to, message) {
    throw new Error("create() must be implemented");
  }

  notify(to, message) {
    const notification = this.create(to, message);
    return notification.send();
  }
}

export class EmailCreator extends NotificationCreator {
  create(to, message) {
    return new EmailNotification(to, message);
  }
}

export class SmsCreator extends NotificationCreator {
  create(to, message) {
    return new SmsNotification(to, message);
  }
}

export class PushCreator extends NotificationCreator {
  create(to, message) {
    return new PushNotification(to, message);
  }
}

export function demo() {
  const creators = [new EmailCreator(), new SmsCreator(), new PushCreator()];

  for (const creator of creators) {
    console.log(creator.notify("ana@example.com", "Your order is out for delivery"));
  }
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
