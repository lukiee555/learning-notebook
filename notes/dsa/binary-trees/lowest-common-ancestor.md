---
title: Lowest Common Ancestor in a Binary Tree
summary: The node where the two searches meet
tags: tree, recursion
problem: DSA-13-03-08
added: 2026-12-27
updated: 2026-12-27
---

![Lowest Common Ancestor in a Binary Tree: The node where the two searches meet](images/lowest-common-ancestor-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Each side reports what it found.
- **Remember:** found on both sides means this node is the answer.
- **Cost:** O(n) time, O(h) space.

## Problem

Return the deepest node that has both `p` and `q` below it. A node counts as being below itself. Both nodes are in the tree.

```text
root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p = 5, q = 1
output = 3
```

## Approach

| Way | Time | Space |
|---|---|---|
| Save both root-to-node paths and compare them | O(n) | O(h) |
| One walk that returns what it found | O(n) | O(h) |

Steps for the best way:

1. Empty, `p` or `q`: return this node.
2. Search the left side and the right side.
3. Both found something: this node is the answer.
4. Otherwise pass up the side that found something.

## Dry run

Tree: `[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4]`

| Node | Left returns | Right returns | Returns |
|---|---|---|---|
| 5 | not searched | not searched | 5, it is p |
| 1 | not searched | not searched | 1, it is q |
| 3 | 5 | 1 | 3, both sides found |

## Code

```java
class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);
        if (left != null && right != null) return root;
        return left != null ? left : right;
    }
}
```

```python
class Solution:
    def lowestCommonAncestor(self, root, p, q):
        if not root or root is p or root is q:
            return root
        left = self.lowestCommonAncestor(root.left, p, q)
        right = self.lowestCommonAncestor(root.right, p, q)
        if left and right:
            return root
        return left or right
```

## Mistakes to avoid

- Comparing values when the tree can hold duplicates: compare the nodes themselves.
- Trusting the result when one of the nodes may be missing: it returns the one it found.

## Test yourself

### Q: p = 5 and q = 4, and 4 is below 5. Why is stopping at 5 correct?

5 is returned without searching below it. Nothing is found elsewhere, so 5 goes to the top, and 5 is the ancestor of both.

### Q: How is it easier in a BST?

The values show the direction. Walk down until `p` and `q` fall on different sides.
