import { isMain } from "../../_shared/demo.js";
/**
 * Repository
 *
 * Isolates data access. The domain talks in entities, not SQL/fetch.
 */

export class InMemoryUserRepository {
  constructor() {
    this.users = new Map();
  }

  save(user) {
    this.users.set(user.id, { ...user });
    return this.findById(user.id);
  }

  findById(id) {
    return this.users.get(id) ?? null;
  }

  findByEmail(email) {
    return [...this.users.values()].find((user) => user.email === email) ?? null;
  }

  all() {
    return [...this.users.values()];
  }
}

export class UserService {
  constructor(repository) {
    this.repository = repository;
  }

  register({ id, name, email }) {
    if (this.repository.findByEmail(email)) {
      throw new Error("email already registered");
    }
    return this.repository.save({ id, name, email });
  }
}

export function demo() {
  const repo = new InMemoryUserRepository();
  const service = new UserService(repo);

  service.register({ id: 1, name: "Ana", email: "ana@example.com" });
  console.log(repo.findByEmail("ana@example.com"));
  console.log("all:", repo.all());
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
