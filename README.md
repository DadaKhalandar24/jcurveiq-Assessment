
                                                                Task 1: Explanation
Design & pluggable eviction policy:
I used a simple Strategy-style design: the Cache class contains the core map (key → Node) and delegates ordering and eviction decisions to an EvictionPolicy instance. EvictionPolicy is an abstract interface (documented by methods) and concrete classes implement policy-specific logic (e.g., LRUCachePolicy, FIFOCachePolicy). The cache logic (lookup, insert, update, eviction triggers) is independent of the specific policy: to add a new policy (LFU, random, TTL-based), implement the same interface and pass an instance into Cache. This keeps the cache logic stable and enables easy extension.
Data structures & O(1) operations:
The cache uses a Map (JS Map) for O(1) average lookups of key → node. Each stored entry is a Node that's part of a doubly-linked list maintained by the policy. For LRU, the linked list order represents recency (head = MRU, tail = LRU); get moves the node to the head and put inserts/updates at the head — both operations are O(1) because they just update a few pointers and the map. For FIFO, the policy appends new nodes to the tail and evicts from the head; get does not alter the list so it's O(1) (pure map lookup). The combination of a hash map plus a linked list gives O(1) get and put (amortized) while allowing fast eviction.
Time complexity & trade-offs:
get(key) does a map lookup (O(1) average) and notifies the policy (O(1) pointer updates for LRU; no-op for FIFO), so overall O(1). put(key, value) does a map check and either updates or creates a Node, informs the policy (O(1)), then (if over capacity) calls evict() (O(1)) to pick and remove a victim. The main trade-off is memory overhead: storing both map entries and linked-list pointers uses extra memory (but necessary for O(1) eviction). Also, the design stores Node objects referenced by both the map and the policy list — this avoids duplication of data and keeps operations efficient.
Edge cases considered:
•	get for a missing key returns null to indicate a miss. (Could use undefined or throw; null is explicit.)
•	Eviction when the cache is empty should not happen (capacity > 0), but evict() returns null if no candidate exists; cache code guards against that.
•	put updating an existing key: for LRU we treat update as an access and move it to MRU; for FIFO updates we preserve original insertion order (we pass isNew to the FIFO policy so it doesn't change order).
•	Capacity validation: constructor throws if capacity is not a positive integer.
•	Deleting an arbitrary key updates both map and policy via onDelete.





                                           Task 2: Design Pattern Application

I would use the **Observer Pattern** for this notification system.

Why this pattern is suitable:
The Observer pattern is ideal for scenarios where multiple independent components need to be notified when an event occurs, without the event source needing to know the details of those components. This matches our requirement where document uploads need to trigger notifications to various modules.

How it works:
The pattern defines a one-to-many dependency between objects so that when one object changes state, all its dependents are notified automatically.

Implementation Approach:
- Create a `DocumentUploadManager` (Subject) that maintains a list of observer modules
- Define a `DocumentUploadObserver` interface with an `onDocumentUploaded()` method
- Each module (Analytics, Alerts, Audit) implements this interface
- When a document is uploaded, the manager notifies all registered observers

Loose Coupling Achieved:
The upload component doesn't need to know about the specific modules - it only works with the observer interface. New modules can be added by simply implementing the interface and registering with the upload manager, without modifying the core upload logic.



