# jcurveiq Assessment

## Task 1: LRU and FIFO cache implementation

This repository includes two bounded in-memory caches implemented with JavaScript's built-in `Map`.

### Capacity validation

Both constructors require a positive integer capacity. Invalid values (including zero, negative numbers, fractions, strings, and `NaN`) throw a `RangeError`.

### LRU (Least Recently Used)

- `get(key)` returns the stored value or `null` on a miss.
- A successful `get` moves the key to the most-recently-used position.
- `put(key, value)` inserts or updates a key; an update makes that key most recently used.
- When capacity is exceeded, the least recently used key is evicted.
- `keys()` returns keys from most recently used to least recently used.

### FIFO (First In, First Out)

- `get(key)` returns the stored value or `null` on a miss and does not change insertion order.
- `put(key, value)` inserts a new key or updates an existing value.
- Updating an existing key preserves its original insertion position and never evicts another entry.
- When a new key is inserted into a full cache, the oldest inserted key is evicted.
- `keys()` returns keys from oldest inserted to newest inserted.

### Complexity

JavaScript `Map` lookup, insertion, and deletion are O(1) on average. Cache `get` and `put` operations therefore take O(1) average time, including eviction. The `keys()` methods return arrays and take O(n) time and O(n) additional space.

### Run the demo and tests

Requires a Node.js version that supports the built-in `node:test` module (Node.js 18 or later).

```bash
node task1.js
node --test task1.test.js
```

The automated tests cover cache ordering, eviction, updates, missing keys, and invalid capacities.

## Task 2: Design Pattern Application

I would use the **Observer Pattern** for this notification system.

### Why this pattern is suitable

The Observer pattern is ideal for scenarios where multiple independent components need to be notified when an event occurs, without the event source needing to know the details of those components. This matches our requirement where document uploads need to trigger notifications to various modules.

### How it works

The pattern defines a one-to-many dependency between objects so that when one object changes state, all its dependents are notified automatically.

### Implementation Approach

- Create a `DocumentUploadManager` (Subject) that maintains a list of observer modules.
- Define a `DocumentUploadObserver` interface with an `onDocumentUploaded()` method.
- Each module (Analytics, Alerts, Audit) implements this interface.
- When a document is uploaded, the manager notifies all registered observers.

### Loose Coupling Achieved

The upload component doesn't need to know about the specific modules - it only works with the observer interface. New modules can be added by simply implementing the interface and registering with the upload manager, without modifying the core upload logic.
