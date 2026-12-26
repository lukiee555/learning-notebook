---
title: Check for a Balanced Binary Tree
summary: Measure the height and spot imbalance in the same walk
tags: tree, recursion
problem: DSA-13-02-03
added: 2026-12-27
updated: 2026-12-27
---

![Check for a Balanced Binary Tree: Measure the height and spot imbalance in the same walk](images/balanced-binary-tree-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Postorder that can fail early.
- **Remember:** return -1 as soon as a part is not balanced.
- **Cost:** O(n) time, O(h) space.

## Problem

A tree is balanced when, at every node, the heights of the two sides differ by at most 1. Return whether the tree is balanced.

```text
root = [3, 9, 20, null, null, 15, 7]   gives true
root = [1, 2, null, 3]                 gives false
```

## Approach

| Way | Time | Space |
|---|---|---|
| Find both heights again at every node | O(n²) worst | O(h) |
| Height that returns -1 when unbalanced | O(n) | O(h) |

Steps for the best way:

1. An empty tree has height 0.
2. Get the left height. If it is -1, return -1.
3. Get the right height. If it is -1, return -1.
4. If they differ by more than 1, return -1.
5. Otherwise return 1 plus the larger height.

## Dry run

Tree: `[1, 2, null, 3, null]`

| Node | Left | Right | Returns |
|---|---|---|---|
| 3 | 0 | 0 | 1 |
| 2 | 1 | 0 | 2 |
| 1 | 2 | 0 | -1, not balanced |

## Code

```java
class Solution {
    public boolean isBalanced(TreeNode root) {
        return height(root) != -1;
    }

    private int height(TreeNode node) {
        if (node == null) return 0;
        int left = height(node.left);
        if (left == -1) return -1;
        int right = height(node.right);
        if (right == -1 || Math.abs(left - right) > 1) return -1;
        return 1 + Math.max(left, right);
    }
}
```

```python
class Solution:
    def isBalanced(self, root):
        def height(node):
            if not node:
                return 0
            left = height(node.left)
            if left == -1:
                return -1
            right = height(node.right)
            if right == -1 or abs(left - right) > 1:
                return -1
            return 1 + max(left, right)
        return height(root) != -1
```

## Mistakes to avoid

- Checking only the root: a deeper node can be the unbalanced one.
- Calling a separate height function inside every call.

## Test yourself

### Q: Why is the simple way O(n²) in the worst case?

In a skewed tree each node measures the heights below it again: n + (n-1) + (n-2) and so on.

### Q: Why is -1 safe as a signal?

A real height is never negative.
