import { isMain } from "../../_shared/demo.js";
/**
 * Adapter
 *
 * Converts a class interface into the interface the client expects.
 * Lets incompatible classes work together.
 */

export class LegacyXmlGateway {
  fetchXml() {
    return "<user><name>Ana</name><role>admin</role></user>";
  }
}

export class JsonUserService {
  getUser() {
    throw new Error("getUser() must be implemented");
  }
}

export class XmlToJsonAdapter extends JsonUserService {
  constructor(legacyGateway) {
    super();
    this.legacyGateway = legacyGateway;
  }

  getUser() {
    const xml = this.legacyGateway.fetchXml();
    const name = xml.match(/<name>(.*?)<\/name>/)?.[1];
    const role = xml.match(/<role>(.*?)<\/role>/)?.[1];
    return { name, role };
  }
}

export function demo() {
  const legacy = new LegacyXmlGateway();
  const adapter = new XmlToJsonAdapter(legacy);
  console.log("client expects JSON:", adapter.getUser());
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
