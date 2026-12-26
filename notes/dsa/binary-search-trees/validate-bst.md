---
title: Check If a Tree Is a BST
summary: Every node must fit inside a range set by its ancestors
tags: bst, recursion
problem: DSA-14-02-04
added: 2026-12-27
updated: 2026-12-27
---

![Check If a Tree Is a BST: Every node must fit inside a range set by its ancestors](images/validate-bst-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Pass limits down.
- **Remember:** left narrows the top limit, right narrows the bottom limit.
- **Cost:** O(n) time, O(h) space.

## Problem

Return true when every node is larger than its whole left side and smaller than its whole right side.

```text
root = [5, 3, 6, 2, 4, null, 7]         gives true
root = [7, 5, 10, 3, 6, 4, 15]         gives false: 4 is right of 7
```

## Approach

| Way | Time | Space |
|---|---|---|
| Compare every node with its whole sides | O(n²) worst | O(h) |
| Inorder must always grow | O(n) | O(h) |
| Pass a lower and an upper limit | O(n) | O(h) |

Steps for the best way:

1. The root may be anything: no limits yet.
2. A node at or outside its limits breaks the rule.
3. Going left: the node becomes the upper limit.
4. Going right: the node becomes the lower limit.

## Dry run

Tree: `[7, 5, 10, 3, 6, 4, 15]`

| Node | Allowed range | OK? |
|---|---|---|
| 7 | any | yes |
| 5 | below 7 | yes |
| 10 | above 7 | yes |
| 4 | between 7 and 10 | no |

## Code

```java
class Solution {
    public boolean isBST(TreeNode root) {
        return fits(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    private boolean fits(TreeNode node, long low, long high) {
        if (node == null) return true;
        if (node.val <= low || node.val >= high) return false;
        return fits(node.left, low, node.val) && fits(node.right, node.val, high);
    }
}
```

```python
class Solution:
    def isBST(self, root):
        def fits(node, low, high):
            if not node:
                return True
            if not low < node.val < high:
                return False
            return fits(node.left, low, node.val) and fits(node.right, node.val, high)
        return fits(root, float("-inf"), float("inf"))
```

## Mistakes to avoid

- Checking only the two children: 4 is fine under 10, but not under 7.
- Using `int` limits in Java, which fails for the smallest and largest int.

## Test yourself

### Q: Why `long` limits in Java?

A node can hold the smallest or largest int, and that value must still be strictly inside the limits.

### Q: How does the inorder check work?

Remember the last value. The first time a value is not larger than it, the tree is not a BST.
