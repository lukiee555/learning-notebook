---
title: Binary Search Tree Introduction
summary: Smaller on the left, larger on the right, at every node
tags: bst, basics
problem: DSA-14-01-01
added: 2026-12-27
updated: 2026-12-27
---

![Binary Search Tree Introduction: Smaller on the left, larger on the right, at every node](images/bst-introduction-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Each comparison throws away one whole side.
- **Remember:** inorder of a BST is always sorted.
- **Cost:** search, insert and delete take O(h): log n when balanced, n when skewed.

## What it is

A binary search tree (BST) is a binary tree with an order rule: every value in a node's left side is smaller than the node, and every value in its right side is larger. The rule holds for the whole side, not only for the two children.

```text
      8
     / \
    4   12
   / \  / \
  2  6 10  14
inorder: 2 4 6 8 10 12 14
```

## Rules to know

- **Order rule:** whole left side < node < whole right side.
- **Every part is a BST:** pick any node and the rule still holds below it.
- **Repeated values:** pick one side for them, or store a count in the node.
- **AVL tree:** heights at each node differ by at most 1. Turns itself after changes.
- **Red-Black tree:** colour rules keep it roughly balanced with fewer turns.

## Why balance matters

| Shape | Height | Search in 1 million nodes |
|---|---|---|
| Balanced | about 20 | about 20 steps |
| Red-Black | at most 2 × log2(n + 1) | at most about 40 steps |
| Skewed | 1,000,000 | up to 1 million steps |

## Compare with others

| Way | Search | Good for |
|---|---|---|
| Sorted array | O(log n) | Data that rarely changes |
| Hash map | O(1) average | Exact lookups, no order needed |
| Balanced BST | O(log n) | Changing data that must stay in order |

## Code

```java
class Solution {
    // Java's TreeMap and TreeSet are Red-Black trees
    TreeMap<Integer, String> map = new TreeMap<>(Map.of(4, "d", 8, "h", 12, "l"));
    public Integer below(int key) { return map.floorKey(key); }     // largest key <= key
    public Integer above(int key) { return map.ceilingKey(key); }   // smallest key >= key
}
```

```python
from bisect import bisect_left, bisect_right


class Solution:
    # Python has no built-in BST. A sorted list with bisect covers many cases.
    def below(self, keys, key):  # largest value <= key
        i = bisect_right(keys, key)
        return keys[i - 1] if i else None

    def above(self, keys, key):  # smallest value >= key
        i = bisect_left(keys, key)
        return keys[i] if i < len(keys) else None
```

## Mistakes to avoid

- Checking the rule only between a node and its two children.
- Saying a BST search is always O(log n): it is O(h), and h can be n.
- Expecting `insort` on a Python list to be O(log n): moving the items costs O(n).

## Test yourself

### Q: What happens when you insert 1, 2, 3, 4, 5 in order into a plain BST?

Each value goes to the right, so the tree is a line of height 5. Search becomes O(n).

### Q: When do you pick a balanced BST over a hash map?

When you need order: the next larger key, a range of keys, or the smallest key.

### Q: How do databases use this idea?

Many indexes use B-trees: wide balanced search trees with many keys in each node, so few disk reads are needed.
