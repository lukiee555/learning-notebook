---
title: Floor and Ceil in a BST
summary: Remember the last good value while you walk down
tags: bst, binary search
problem: DSA-14-01-03
added: 2026-12-27
updated: 2026-12-27
---

![Floor and Ceil in a BST: Remember the last good value while you walk down](images/floor-ceil-bst-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Walk down and keep the best so far.
- **Remember:** a smaller node may be the floor, a larger node may be the ceil.
- **Cost:** O(h) time, O(1) space.

## Problem

The floor is the largest value that is at most `key`. The ceil is the smallest value that is at least `key`. Return both, with -1 for a missing one.

```text
root = [8, 4, 12, 2, 6, 10, 14], key = 11
output = [10, 12]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Inorder list, then scan | O(n) | O(n) |
| Two walks, one for each answer | O(h) | O(1) |
| One walk for both | O(h) | O(1) |

Steps for the best way:

1. Start with floor = -1 and ceil = -1.
2. Node equals the key: both are the key. Stop.
3. Node is smaller: it is the new floor. Go right.
4. Node is larger: it is the new ceil. Go left.

## Dry run

Tree: `[8, 4, 12, 2, 6, 10, 14]`

| At | Compare with 11 | Floor | Ceil |
|---|---|---|---|
| 8 | smaller, go right | 8 | -1 |
| 12 | larger, go left | 8 | 12 |
| 10 | smaller, go right | 10 | 12 |
| empty | stop | 10 | 12 |

## Code

```java
class Solution {
    public List<Integer> floorCeilOfBST(TreeNode root, int key) {
        int floor = -1, ceil = -1;
        while (root != null) {
            if (root.val == key) return List.of(key, key);
            if (root.val < key) {
                floor = root.val;
                root = root.right;
            } else {
                ceil = root.val;
                root = root.left;
            }
        }
        return List.of(floor, ceil);
    }
}
```

```python
class Solution:
    def floorCeilOfBST(self, root, key):
        floor = ceil = -1
        while root:
            if root.val == key:
                return [key, key]
            if root.val < key:
                floor, root = root.val, root.right
            else:
                ceil, root = root.val, root.left
        return [floor, ceil]
```

## Mistakes to avoid

- Stopping at the first smaller node: a closer one may be on its right.
- Using -1 for "missing" when -1 can be a real value.

## Test yourself

### Q: Why is a later floor always better than an earlier one?

After a smaller node we go right, so every node from there on is larger than it.

### Q: How does this find the next larger value of a node?

Treat an equal value as "go right" and keep the last larger node. That is the inorder successor.
