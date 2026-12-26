---
title: Diameter of a Binary Tree
summary: The longest path bends at some node: try them all
tags: tree, recursion
problem: DSA-13-02-04
added: 2026-12-27
updated: 2026-12-27
---

![Diameter of a Binary Tree: The longest path bends at some node: try them all](images/diameter-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Return the height, update the best on the side.
- **Remember:** path through a node = left height + right height, in edges.
- **Cost:** O(n) time, O(h) space.

## Problem

Return the number of edges on the longest path between any two nodes. The path does not have to pass through the root.

```text
root = [1, 2, 3, 4, 5]
output = 3, by the path 4, 2, 1, 3
```

## Approach

| Way | Time | Space |
|---|---|---|
| Find heights again at every node | O(n²) worst | O(h) |
| Update the best while finding the height once | O(n) | O(h) |

Steps for the best way:

1. Keep `best = 0` outside the recursion.
2. At a node, get the left and right heights.
3. Update `best` with left + right.
4. Return 1 plus the larger height to the parent.

## Dry run

Tree: `[1, 2, 3, 4, 5]`

| Node | Left | Right | Best | Returns |
|---|---|---|---|---|
| 4 | 0 | 0 | 0 | 1 |
| 5 | 0 | 0 | 0 | 1 |
| 2 | 1 | 1 | 2 | 2 |
| 3 | 0 | 0 | 2 | 1 |
| 1 | 2 | 1 | 3 | 3 |

## Code

```java
class Solution {
    private int best;

    public int diameterOfBinaryTree(TreeNode root) {
        best = 0;
        height(root);
        return best;
    }

    private int height(TreeNode node) {
        if (node == null) return 0;
        int left = height(node.left);
        int right = height(node.right);
        best = Math.max(best, left + right);
        return 1 + Math.max(left, right);
    }
}
```

```python
class Solution:
    def diameterOfBinaryTree(self, root):
        best = 0
        def height(node):
            nonlocal best
            if not node:
                return 0
            left, right = height(node.left), height(node.right)
            best = max(best, left + right)
            return 1 + max(left, right)
        height(root)
        return best
```

## Mistakes to avoid

- Returning the diameter to the parent: the parent needs a height.
- Adding 1 to left + right, which counts nodes instead of edges.
- Looking only at the root.

## Test yourself

### Q: Why can't a node pass `left + right` upwards?

A path through the parent can use only one of the child's sides. Using both would visit the child twice.

### Q: How do you get the answer in nodes?

Add 1 to the number of edges.
