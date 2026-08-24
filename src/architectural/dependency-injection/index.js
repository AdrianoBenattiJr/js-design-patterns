import { isMain } from "../../_shared/demo.js";
/**
 * Dependency Injection
 *
 * Dependencies are received from outside (constructor/parameter), not created
 * internally. Makes testing and swapping implementations easier.
 */

export class Mailer {
  send(to, body) {
    return `sent to ${to}: ${body}`;
  }
}

export class FakeMailer {
  constructor() {
    this.sent = [];
  }

  send(to, body) {
    this.sent.push({ to, body });
    return `fake: ${to}`;
  }
}

export class SignupService {
  constructor(mailer) {
    this.mailer = mailer;
  }

  register(email) {
    return this.mailer.send(email, "welcome");
  }
}

export function demo() {
  const fake = new FakeMailer();
  const service = new SignupService(fake);
  service.register("ana@example.com");
  console.log("sent:", fake.sent);

  const prod = new SignupService(new Mailer());
  console.log(prod.register("bruno@example.com"));
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
