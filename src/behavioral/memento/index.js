import { isMain } from "../../_shared/demo.js";
/**
 * Memento
 *
 * Captures and restores an object's internal state without breaking encapsulation.
 * Originator creates the memento; Caretaker stores the history.
 */

export class EditorOriginator {
  constructor() {
    this.content = "";
    this.cursor = 0;
  }

  type(text) {
    this.content += text;
    this.cursor = this.content.length;
  }

  save() {
    return { content: this.content, cursor: this.cursor };
  }

  restore(memento) {
    this.content = memento.content;
    this.cursor = memento.cursor;
  }
}

export class HistoryCaretaker {
  constructor() {
    this.snapshots = [];
  }

  push(memento) {
    this.snapshots.push(memento);
  }

  pop() {
    return this.snapshots.pop();
  }
}

export function demo() {
  const editor = new EditorOriginator();
  const history = new HistoryCaretaker();

  editor.type("Hello");
  history.push(editor.save());

  editor.type(", world");
  history.push(editor.save());

  editor.type("!!!");
  console.log("now:", editor.content);

  editor.restore(history.pop());
  console.log("undo 1:", editor.content);
  editor.restore(history.pop());
  console.log("undo 2:", editor.content);
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
