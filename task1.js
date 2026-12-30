// -------------------------------------------
// Cache capacity validation
// -------------------------------------------
function validateCapacity(capacity) {
  if (!Number.isInteger(capacity) || capacity <= 0) {
    throw new RangeError("Capacity must be a positive integer");
  }
}

// -------------------------------------------
// LRU Cache Implementation
// -------------------------------------------
class LRUCache {
  constructor(capacity) {
    validateCapacity(capacity);
    this.capacity = capacity;
    this.cache = new Map(); // oldest (least recent) -> newest (most recent)
  }

  get(key) {
    if (!this.cache.has(key)) return null;

    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }

    this.cache.set(key, value);

    if (this.cache.size > this.capacity) {
      const leastRecentlyUsedKey = this.cache.keys().next().value;
      this.cache.delete(leastRecentlyUsedKey);
    }
  }

  keys() {
    return Array.from(this.cache.keys()).reverse(); // most recent -> oldest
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
    validateCapacity(capacity);
    this.capacity = capacity;
    this.cache = new Map(); // oldest inserted -> newest inserted
  }

  get(key) {
    return this.cache.has(key) ? this.cache.get(key) : null;
  }

  put(key, value) {
    // Updating an entry must preserve its original insertion position.
    // In particular, it must not evict another entry when the cache is full.
    if (this.cache.has(key)) {
      this.cache.set(key, value);
      return;
    }

    if (this.cache.size >= this.capacity) {
      const oldestInsertedKey = this.cache.keys().next().value;
      this.cache.delete(oldestInsertedKey);
    }

    this.cache.set(key, value);
  }

  keys() {
    return Array.from(this.cache.keys()); // oldest -> newest
  }

  contains(key) {
    return this.cache.has(key);
  }

  size() {
    return this.cache.size;
  }
}

// -------------------------------------------
// Demo
// -------------------------------------------
function runDemo() {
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
}

if (require.main === module) {
  runDemo();
}

module.exports = { FIFOCache, LRUCache, validateCapacity };
