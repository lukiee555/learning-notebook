---
title: LRU Cache
summary: A map finds the entry, a list knows its age
tags: design, hash map, linked list
problem: DSA-12-04-08
added: 2026-12-27
updated: 2026-12-27
---

![LRU Cache: A map finds the entry, a list knows its age](images/lru-cache-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Hash map plus doubly linked list.
- **Remember:** every use moves the entry to the newest end.
- **Cost:** O(1) time for get and put, O(capacity) space.

## Problem

Design a cache with a fixed capacity. `get` returns the value or -1. `put` adds or changes a value. When the cache is full, the entry that was not used for the longest time is removed.

```text
capacity 2: put(1,1), put(2,2), get(1) = 1
put(3,3) removes key 2, so get(2) = -1
```

## Approach

| Way | Time | Space |
|---|---|---|
| Map with a time for each entry | put O(n) | O(capacity) |
| Hash map and doubly linked list | O(1) | O(capacity) |

Steps for the best way:

1. The list goes from oldest to newest, with a dummy node at both ends.
2. get: find the node, move it to the newest end.
3. put: a known key is removed first.
4. Add the node at the newest end and to the map.
5. Too many: remove the node after the oldest dummy, also from the map.

## Dry run

Capacity 2

| Call | Oldest to newest | Returns |
|---|---|---|
| put 1, put 2 | 1, 2 | nothing |
| get 1 | 2, 1 | 1 |
| put 3 | 1, 3 | 2 is removed |
| get 2 | 1, 3 | -1 |

## Code

```java
class LRUCache {
    private static class Node {
        int key, value;
        Node prev, next;
        Node(int key, int value) { this.key = key; this.value = value; }
    }

    private final int capacity;
    private final Map<Integer, Node> map = new HashMap<>();
    private final Node oldest = new Node(0, 0), newest = new Node(0, 0);

    public LRUCache(int capacity) {
        this.capacity = capacity;
        oldest.next = newest;
        newest.prev = oldest;
    }

    public int get(int key) {
        Node node = map.get(key);
        if (node == null) return -1;
        remove(node);
        addNewest(node);
        return node.value;
    }

    public void put(int key, int value) {
        if (map.containsKey(key)) remove(map.get(key));
        Node node = new Node(key, value);
        map.put(key, node);
        addNewest(node);
        if (map.size() > capacity) {
            Node old = oldest.next;
            remove(old);
            map.remove(old.key);
        }
    }

    private void remove(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    private void addNewest(Node node) {
        node.prev = newest.prev;
        node.next = newest;
        newest.prev.next = node;
        newest.prev = node;
    }
}
```

```python
from collections import OrderedDict


class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.data = OrderedDict()  # a hash map with a linked list inside

    def get(self, key):
        if key not in self.data:
            return -1
        self.data.move_to_end(key)
        return self.data[key]

    def put(self, key, value):
        self.data[key] = value
        self.data.move_to_end(key)
        if len(self.data) > self.capacity:
            self.data.popitem(last=False)
```

## Mistakes to avoid

- Not saving the key in the node: you need it to clean the map.
- Forgetting that `get` also counts as a use.
- A singly linked list: removing a node then needs its previous node.

## Test yourself

### Q: Why are the two dummy nodes useful?

Adding and removing never has to check for an empty list or for the ends.

### Q: How is LFU different?

It removes the entry used the fewest times, so it needs one list for each use count.
