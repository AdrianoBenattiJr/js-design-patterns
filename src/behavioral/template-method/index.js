import { isMain } from "../../_shared/demo.js";
/**
 * Template Method
 *
 * Defines the skeleton of an algorithm in the base class.
 * Specific steps are implemented (or overridden) in subclasses.
 */

export class ReportGenerator {
  generate() {
    return [this.header(), this.body(), this.footer()].join("\n");
  }

  header() {
    return "=== REPORT ===";
  }

  body() {
    throw new Error("body() is required");
  }

  footer() {
    return "=== END ===";
  }
}

export class SalesReport extends ReportGenerator {
  constructor(rows) {
    super();
    this.rows = rows;
  }

  body() {
    return this.rows.map((row) => `${row.product}: ${row.amount}`).join("\n");
  }
}

export class HtmlSalesReport extends ReportGenerator {
  constructor(rows) {
    super();
    this.rows = rows;
  }

  header() {
    return "<h1>Report</h1>";
  }

  body() {
    const items = this.rows.map((row) => `<li>${row.product}: ${row.amount}</li>`).join("");
    return `<ul>${items}</ul>`;
  }

  footer() {
    return "<small>generated automatically</small>";
  }
}

export function demo() {
  const rows = [
    { product: "shirt", amount: 12 },
    { product: "cap", amount: 7 },
  ];

  console.log(new SalesReport(rows).generate());
  console.log("---");
  console.log(new HtmlSalesReport(rows).generate());
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
