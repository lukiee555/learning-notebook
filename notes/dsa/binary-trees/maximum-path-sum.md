---
title: Maximum Path Sum
summary: Like the diameter, but adding values and dropping losses
tags: tree, recursion
problem: DSA-13-02-05
added: 2026-12-27
updated: 2026-12-27
---

![Maximum Path Sum: Like the diameter, but adding values and dropping losses](images/maximum-path-sum-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Return one side, record both sides.
- **Remember:** a negative side counts as 0.
- **Cost:** O(n) time, O(h) space.

## Problem

A path is a chain of connected nodes that visits each node at most once. Return the largest sum of any path with at least one node.

```text
root = [-10, 9, 20, null, null, 15, 7]
output = 42, by the path 15, 20, 7
```

## Approach

| Way | Time | Space |
|---|---|---|
| Try every node as the bend and search down from it | O(n²) | O(h) |
| One postorder walk | O(n) | O(h) |

Steps for the best way:

1. Start `best` at the smallest number, not 0.
2. Take each side's gain, but never less than 0.
3. Update `best` with node + left + right.
4. Return node + the larger side.

## Dry run

Tree: `[-10, 9, 20, null, null, 15, 7]`

| Node | Left gain | Right gain | Best | Returns |
|---|---|---|---|---|
| 9 | 0 | 0 | 9 | 9 |
| 15 | 0 | 0 | 15 | 15 |
| 7 | 0 | 0 | 15 | 7 |
| 20 | 15 | 7 | 42 | 35 |
| -10 | 9 | 35 | 42 | 25 |

## Code

```java
class Solution {
    private int best;

    public int maxPathSum(TreeNode root) {
        best = Integer.MIN_VALUE;
        gain(root);
        return best;
    }

    private int gain(TreeNode node) {
        if (node == null) return 0;
        int left = Math.max(0, gain(node.left));
        int right = Math.max(0, gain(node.right));
        best = Math.max(best, node.val + left + right);
        return node.val + Math.max(left, right);
    }
}
```

```python
class Solution:
    def maxPathSum(self, root):
        best = float("-inf")
        def gain(node):
            nonlocal best
            if not node:
                return 0
            left = max(0, gain(node.left))
            right = max(0, gain(node.right))
            best = max(best, node.val + left + right)
            return node.val + max(left, right)
        gain(root)
        return best
```

## Mistakes to avoid

- Starting `best` at 0: a tree with only negative values then gives the wrong answer.
- Returning node + left + right, which is a forked path.

## Test yourself

### Q: Why does 0 replace a negative gain?

The path is free to stop at the node, so a side that lowers the sum is simply left out.

### Q: What does the walk return for a tree with one node, -3?

`best` becomes -3, because the path needs at least one node.
