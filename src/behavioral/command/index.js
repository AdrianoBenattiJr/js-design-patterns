import { isMain } from "../../_shared/demo.js";
/**
 * Command
 *
 * Encapsulates a request as an object. Lets you queue, undo,
 * log, and parameterize clients with different requests.
 */

export class Editor {
  constructor() {
    this.text = "";
  }
}

export class Command {
  constructor(editor) {
    this.editor = editor;
  }

  execute() {
    throw new Error("execute() must be implemented");
  }

  undo() {
    throw new Error("undo() must be implemented");
  }
}

export class TypeCommand extends Command {
  constructor(editor, chunk) {
    super(editor);
    this.chunk = chunk;
  }

  execute() {
    this.editor.text += this.chunk;
  }

  undo() {
    this.editor.text = this.editor.text.slice(0, -this.chunk.length);
  }
}

export class ClearCommand extends Command {
  execute() {
    this.backup = this.editor.text;
    this.editor.text = "";
  }

  undo() {
    this.editor.text = this.backup;
  }
}

export class CommandHistory {
  constructor() {
    this.stack = [];
  }

  run(command) {
    command.execute();
    this.stack.push(command);
  }

  undo() {
    const command = this.stack.pop();
    command?.undo();
  }
}

export function demo() {
  const editor = new Editor();
  const history = new CommandHistory();

  history.run(new TypeCommand(editor, "Hello"));
  history.run(new TypeCommand(editor, ", world"));
  console.log("after typing:", editor.text);

  history.undo();
  console.log("undo:", editor.text);

  history.run(new ClearCommand(editor));
  console.log("clear:", JSON.stringify(editor.text));
  history.undo();
  console.log("undo clear:", editor.text);
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
