/**
 * Mulberry32 — deterministic seeded PRNG
 * Deterministic, testable, and fast. Each call to next() returns a float [0, 1).
 */
export function createSeededRandom(seed) {
  let s = seed >>> 0;
  return {
    next() {
      s |= 0; s = s + 0x6D2B79F5 | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = t + Math.imul(t ^ (t >>> 7), 61 | t) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    /** Integer in [min, max] inclusive */
    int(min, max) {
      return Math.floor(this.next() * (max - min + 1)) + min;
    },
    /** Pick a random element from an array */
    pick(arr) {
      return arr[Math.floor(this.next() * arr.length)];
    },
    /** Fisher–Yates shuffle (returns new array) */
    shuffle(arr) {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(this.next() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }
  };
}

/** Session seed: semi-random per page load, testable if overridden */
export function sessionSeed() {
  return Date.now() ^ (Math.random() * 0xFFFFFFFF | 0);
}
