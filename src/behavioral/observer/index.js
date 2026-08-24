import { isMain } from "../../_shared/demo.js";
/**
 * Observer
 *
 * 1:N dependency. When the subject changes, every observer is notified.
 * Foundation of reactive UI, event emitters, pub/sub.
 */

export class Subject {
  constructor() {
    this.observers = new Set();
  }

  subscribe(observer) {
    this.observers.add(observer);
    return () => this.observers.delete(observer);
  }

  notify(data) {
    for (const observer of this.observers) {
      observer.update(data);
    }
  }
}

export class StockTicker extends Subject {
  constructor(symbol) {
    super();
    this.symbol = symbol;
    this.price = 0;
  }

  setPrice(price) {
    this.price = price;
    this.notify({ symbol: this.symbol, price });
  }
}

export class LoggerObserver {
  update(data) {
    console.log(`[log] ${data.symbol} = ${data.price}`);
  }
}

export class AlertObserver {
  constructor(threshold) {
    this.threshold = threshold;
  }

  update(data) {
    if (data.price >= this.threshold) {
      console.log(`[alert] ${data.symbol} crossed ${this.threshold}`);
    }
  }
}

export function demo() {
  const aapl = new StockTicker("AAPL");
  aapl.subscribe(new LoggerObserver());
  const unsubscribe = aapl.subscribe(new AlertObserver(180));

  aapl.setPrice(178.1);
  aapl.setPrice(181.4);

  unsubscribe();
  aapl.setPrice(185);
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
