// -------------------------------------------
// LRU Cache Implementation
// -------------------------------------------
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map(); // maintains insertion order
  }

  get(key) {
    if (!this.cache.has(key)) return null;

    const value = this.cache.get(key);

    // Move key to end → most recently used
    this.cache.delete(key);
    this.cache.set(key, value);

    return value;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }

    this.cache.set(key, value);

    // If over capacity, remove least recently used (first inserted)
    if (this.cache.size > this.capacity) {
      const oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
    }
  }

  keys() {
    return Array.from(this.cache.keys()).reverse(); // most recent first
  }

  contains(key) {
    return this.cache.has(key);
  }

  size() {
    return this.cache.size;
  }
}


// -------------------------------------------
// FIFO Cache Implementation
// -------------------------------------------
class FIFOCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    return this.cache.has(key) ? this.cache.get(key) : null;
  }

  put(key, value) {
    if (this.cache.size >= this.capacity) {
      const oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
    }
    this.cache.set(key, value);
  }

  keys() {
    return Array.from(this.cache.keys()); // oldest → newest
  }

  contains(key) {
    return this.cache.has(key);
  }

  size() {
    return this.cache.size;
  }
}


// -------------------------------------------
// Demo for Both LRU & FIFO
// -------------------------------------------
console.log("--- LRU Demo (capacity 3) ---");

const lru = new LRUCache(3);

lru.put("A", 1);
lru.put("B", 2);
lru.put("C", 3);

console.log("Inserted A,B,C ->", lru.keys());

lru.get("A");
console.log("After get(A):", lru.keys());

lru.put("D", 4);
console.log("After put(D):", lru.keys(), "size=", lru.size());

console.log("Contains B?", lru.contains("B"));
console.log("Contains A?", lru.contains("A"));


console.log("\n--- FIFO Demo (capacity 3) ---");

const fifo = new FIFOCache(3);

fifo.put("A", 1);
fifo.put("B", 2);
fifo.put("C", 3);

console.log("Inserted A,B,C ->", fifo.keys());

fifo.get("A");
console.log("After get(A) (no order change):", fifo.keys());

fifo.put("D", 4);
console.log("After put(D):", fifo.keys(), "size=", fifo.size());

console.log("Contains A?", fifo.contains("A"));
console.log("Contains B?", fifo.contains("B"));
