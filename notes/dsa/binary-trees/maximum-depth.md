---
title: Maximum Depth of a Binary Tree
summary: One more than the deeper child
tags: tree, recursion
problem: DSA-13-02-01
added: 2026-12-27
updated: 2026-12-27
---

![Maximum Depth of a Binary Tree: One more than the deeper child](images/maximum-depth-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Postorder: ask both children, then answer.
- **Remember:** 1 + max(left, right), and an empty tree is 0.
- **Cost:** O(n) time, O(h) space.

## Problem

Return the number of nodes on the longest path from the root down to a leaf.

```text
root = [1, 2, 3, null, null, null, 6]
output = 3, by the path 1, 3, 6
```

## Approach

| Way | Time | Space |
|---|---|---|
| BFS and count the levels | O(n) | O(w) |
| Recursion: 1 + the deeper child | O(n) | O(h) |

Steps for the best way:

1. No node: the depth is 0.
2. Ask the left child for its depth.
3. Ask the right child for its depth.
4. Return 1 plus the larger of the two.

## Dry run

Tree: `[1, 2, 3, null, null, null, 6]`

| Node | Left | Right | Returns |
|---|---|---|---|
| 2 | 0 | 0 | 1 |
| 6 | 0 | 0 | 1 |
| 3 | 0 | 1 | 2 |
| 1 | 1 | 2 | 3 |

## Code

```java
class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }
}
```

```python
class Solution:
    def maxDepth(self, root):
        if not root:
            return 0
        return 1 + max(self.maxDepth(root.left), self.maxDepth(root.right))
```

## Mistakes to avoid

- Returning 1 for an empty tree.
- Mixing nodes and edges: depth in edges is one less.

## Test yourself

### Q: When is BFS the better choice here?

When the tree is very deep and thin. Recursion could overflow, while the queue stays small.

### Q: What changes for the minimum depth?

A missing child must not count as depth 0. If one side is empty, use the other side.
