import { isMain } from "../../_shared/demo.js";
/**
 * Abstract Factory
 *
 * Families of related objects without coupling the client to concrete classes.
 * Example: light vs dark theme, each producing a consistent Button + Input.
 */

export class Button {
  render() {
    throw new Error("render() must be implemented");
  }
}

export class Input {
  render() {
    throw new Error("render() must be implemented");
  }
}

export class LightButton extends Button {
  render() {
    return "<button class='light'>OK</button>";
  }
}

export class DarkButton extends Button {
  render() {
    return "<button class='dark'>OK</button>";
  }
}

export class LightInput extends Input {
  render() {
    return "<input class='light' />";
  }
}

export class DarkInput extends Input {
  render() {
    return "<input class='dark' />";
  }
}

export class UIFactory {
  createButton() {
    throw new Error("createButton() must be implemented");
  }

  createInput() {
    throw new Error("createInput() must be implemented");
  }
}

export class LightThemeFactory extends UIFactory {
  createButton() {
    return new LightButton();
  }

  createInput() {
    return new LightInput();
  }
}

export class DarkThemeFactory extends UIFactory {
  createButton() {
    return new DarkButton();
  }

  createInput() {
    return new DarkInput();
  }
}

export function renderForm(factory) {
  const button = factory.createButton();
  const input = factory.createInput();
  return [input.render(), button.render()].join("\n");
}

export function demo() {
  console.log("Light theme:\n" + renderForm(new LightThemeFactory()));
  console.log("Dark theme:\n" + renderForm(new DarkThemeFactory()));
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
