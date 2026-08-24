import { isMain } from "../../_shared/demo.js";
/**
 * MVC (Model–View–Controller)
 *
 * Splits data (Model), presentation (View), and orchestration (Controller).
 * Minimal version, no framework.
 */

export class TodoModel {
  constructor() {
    this.items = [];
  }

  add(title) {
    const item = { id: this.items.length + 1, title, done: false };
    this.items.push(item);
    return item;
  }

  toggle(id) {
    const item = this.items.find((todo) => todo.id === id);
    if (item) item.done = !item.done;
    return item;
  }
}

export class TodoView {
  render(items) {
    if (!items.length) return "(empty)";
    return items
      .map((item) => `${item.done ? "[x]" : "[ ]"} ${item.id}. ${item.title}`)
      .join("\n");
  }
}

export class TodoController {
  constructor(model, view) {
    this.model = model;
    this.view = view;
  }

  add(title) {
    this.model.add(title);
    return this.view.render(this.model.items);
  }

  toggle(id) {
    this.model.toggle(id);
    return this.view.render(this.model.items);
  }
}

export function demo() {
  const controller = new TodoController(new TodoModel(), new TodoView());
  console.log(controller.add("study patterns"));
  console.log("---");
  console.log(controller.add("write README"));
  console.log("---");
  console.log(controller.toggle(1));
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
