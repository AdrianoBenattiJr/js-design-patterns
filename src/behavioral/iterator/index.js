import { isMain } from "../../_shared/demo.js";
/**
 * Iterator
 *
 * Traverses a collection without exposing its internal representation.
 * JS already has the iterable protocol (`[Symbol.iterator]`, for...of).
 */

export class Playlist {
  constructor(songs = []) {
    this.songs = songs;
  }

  add(song) {
    this.songs.push(song);
  }

  [Symbol.iterator]() {
    let index = 0;
    const songs = this.songs;
    return {
      next() {
        if (index < songs.length) {
          return { value: songs[index++], done: false };
        }
        return { done: true };
      },
    };
  }

  reversed() {
    const songs = [...this.songs].reverse();
    return {
      [Symbol.iterator]() {
        return songs[Symbol.iterator]();
      },
    };
  }
}

export function demo() {
  const playlist = new Playlist(["Tom Sawyer", "Limelight", "YYZ"]);
  playlist.add("Subdivisions");

  console.log("normal order:");
  for (const song of playlist) {
    console.log("-", song);
  }

  console.log("reversed:");
  for (const song of playlist.reversed()) {
    console.log("-", song);
  }
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
