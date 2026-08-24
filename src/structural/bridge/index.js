import { isMain } from "../../_shared/demo.js";
/**
 * Bridge
 *
 * Splits abstraction from implementation so both can vary independently.
 * Avoids exploding subclass combinations
 * (e.g. RemoteSony, RemoteSamsung, AdvancedRemoteSony...).
 */

export class Device {
  constructor(name) {
    this.name = name;
    this.power = false;
    this.volume = 10;
  }

  isEnabled() {
    return this.power;
  }

  enable() {
    this.power = true;
  }

  disable() {
    this.power = false;
  }

  setVolume(volume) {
    this.volume = Math.max(0, Math.min(100, volume));
  }
}

export class RemoteControl {
  constructor(device) {
    this.device = device;
  }

  togglePower() {
    if (this.device.isEnabled()) {
      this.device.disable();
    } else {
      this.device.enable();
    }
    return `${this.device.name} on? ${this.device.isEnabled()}`;
  }
}

export class AdvancedRemote extends RemoteControl {
  mute() {
    this.device.setVolume(0);
    return `${this.device.name} muted (volume ${this.device.volume})`;
  }

  volumeUp() {
    this.device.setVolume(this.device.volume + 5);
    return `${this.device.name} volume ${this.device.volume}`;
  }
}

export function demo() {
  const tv = new Device("Samsung TV");
  const radio = new Device("Sony Radio");

  const tvRemote = new AdvancedRemote(tv);
  const radioRemote = new AdvancedRemote(radio);

  console.log(tvRemote.togglePower());
  console.log(tvRemote.volumeUp());
  console.log(radioRemote.togglePower());
  console.log(radioRemote.mute());
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
