---
title: Search in a BST
summary: Compare once and go to one side
tags: bst, binary search
problem: DSA-14-01-02
added: 2026-12-27
updated: 2026-12-27
---

![Search in a BST: Compare once and go to one side](images/search-in-bst-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Binary search on a tree.
- **Remember:** smaller goes left, larger goes right.
- **Cost:** O(h) time, O(1) space.

## Problem

Return the node that holds `val`, or null when it is not in the BST.

```text
root = [4, 2, 7, 1, 3], val = 2
output = the node 2, with children 1 and 3
```

## Approach

| Way | Time | Space |
|---|---|---|
| Visit every node | O(n) | O(h) |
| Recursion to one side | O(h) | O(h) |
| Loop to one side | O(h) | O(1) |

Steps for the best way:

1. Start at the root.
2. Stop at an empty node or when the value matches.
3. `val` is smaller: go left. Larger: go right.
4. Return where you stopped.

## Dry run

Tree: `[4, 2, 7, 1, 3]`

| At | Compare with 2 | Next |
|---|---|---|
| 4 | 2 is smaller | left |
| 2 | equal | return it |

## Code

```java
class Solution {
    public TreeNode searchBST(TreeNode root, int val) {
        while (root != null && root.val != val) {
            root = val < root.val ? root.left : root.right;
        }
        return root;
    }
}
```

```python
class Solution:
    def searchBST(self, root, val):
        while root and root.val != val:
            root = root.left if val < root.val else root.right
        return root
```

## Mistakes to avoid

- Searching both sides as in a plain tree, which costs O(n).
- Reading `root.val` before checking that the node exists.

## Test yourself

### Q: Why does the loop need no extra memory while recursion does?

The loop only moves one pointer. Each recursive call keeps a frame until it returns.

### Q: What does the last node before null tell you?

It is where the missing value would be inserted.
