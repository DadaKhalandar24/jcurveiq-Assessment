const test = require("node:test");
const assert = require("node:assert/strict");

const { FIFOCache, LRUCache } = require("./task1");

test("LRU returns null for a missing key", () => {
  const cache = new LRUCache(2);
  assert.equal(cache.get("missing"), null);
});

test("LRU get refreshes the accessed key", () => {
  const cache = new LRUCache(2);
  cache.put("A", 1);
  cache.put("B", 2);

  assert.equal(cache.get("A"), 1);
  assert.deepEqual(cache.keys(), ["A", "B"]);
});

test("LRU update moves the updated key to most recently used", () => {
  const cache = new LRUCache(2);
  cache.put("A", 1);
  cache.put("B", 2);

  cache.put("A", 3);

  assert.equal(cache.get("A"), 3);
  assert.deepEqual(cache.keys(), ["A", "B"]);
});

test("LRU evicts the least recently used entry", () => {
  const cache = new LRUCache(2);
  cache.put("A", 1);
  cache.put("B", 2);
  cache.get("A");
  cache.put("C", 3);

  assert.equal(cache.contains("B"), false);
  assert.deepEqual(cache.keys(), ["C", "A"]);
});

test("LRU keys are listed from most recent to oldest", () => {
  const cache = new LRUCache(3);
  cache.put("A", 1);
  cache.put("B", 2);
  cache.put("C", 3);

  assert.deepEqual(cache.keys(), ["C", "B", "A"]);
});

test("FIFO returns null for a missing key", () => {
  const cache = new FIFOCache(2);
  assert.equal(cache.get("missing"), null);
});

test("FIFO get does not change insertion order", () => {
  const cache = new FIFOCache(2);
  cache.put("A", 1);
  cache.put("B", 2);

  assert.equal(cache.get("A"), 1);
  assert.deepEqual(cache.keys(), ["A", "B"]);
});

test("FIFO evicts the oldest inserted entry", () => {
  const cache = new FIFOCache(2);
  cache.put("A", 1);
  cache.put("B", 2);
  cache.get("A");
  cache.put("C", 3);

  assert.equal(cache.contains("A"), false);
  assert.deepEqual(cache.keys(), ["B", "C"]);
});

test("FIFO update in a full cache does not evict another entry", () => {
  const cache = new FIFOCache(2);
  cache.put("A", 1);
  cache.put("B", 2);

  cache.put("A", 10);

  assert.equal(cache.size(), 2);
  assert.equal(cache.get("A"), 10);
  assert.equal(cache.contains("B"), true);
  assert.deepEqual(cache.keys(), ["A", "B"]);
});

test("FIFO update preserves the original insertion position", () => {
  const cache = new FIFOCache(3);
  cache.put("A", 1);
  cache.put("B", 2);
  cache.put("C", 3);

  cache.put("B", 20);

  assert.deepEqual(cache.keys(), ["A", "B", "C"]);
  assert.equal(cache.get("B"), 20);
});

test("both cache constructors reject invalid capacities", () => {
  for (const Cache of [LRUCache, FIFOCache]) {
    for (const capacity of [0, -1, 1.5, NaN, "2", null]) {
      assert.throws(() => new Cache(capacity), RangeError);
    }
  }
});

test("both caches support a capacity of one", () => {
  for (const Cache of [LRUCache, FIFOCache]) {
    const cache = new Cache(1);
    cache.put("A", 1);
    cache.put("B", 2);

    assert.equal(cache.size(), 1);
    assert.equal(cache.contains("A"), false);
    assert.equal(cache.get("B"), 2);
  }
});
