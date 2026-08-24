import { isMain } from "../../_shared/demo.js";
/**
 * Prototype
 *
 * Creates new objects by copying (cloning) an existing instance,
 * instead of instantiating from scratch. Useful when creation is expensive
 * or when you want to vary from a model.
 */

export class DocumentTemplate {
  constructor({ title, body, stamps = [] }) {
    this.title = title;
    this.body = body;
    this.stamps = [...stamps];
  }

  clone() {
    return new DocumentTemplate({
      title: this.title,
      body: this.body,
      stamps: this.stamps,
    });
  }

  stamp(label) {
    this.stamps.push(label);
    return this;
  }
}

export function demo() {
  const baseContract = new DocumentTemplate({
    title: "Service Agreement",
    body: "The parties agree to the following terms...",
    stamps: ["official-template"],
  });

  const anaContract = baseContract.clone().stamp("signed: Ana");
  const brunoContract = baseContract.clone().stamp("signed: Bruno");

  console.log("base stamps:", baseContract.stamps);
  console.log("ana:", anaContract.stamps);
  console.log("bruno:", brunoContract.stamps);
  console.log("different instances:", anaContract !== brunoContract);
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
