---
title: Boundary Traversal
summary: Left edge down, leaves across, right edge up
tags: tree, dfs
problem: DSA-13-03-02
added: 2026-12-27
updated: 2026-12-27
---

![Boundary Traversal: Left edge down, leaves across, right edge up](images/boundary-traversal-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Three small walks joined together.
- **Remember:** leaves belong only to the leaf walk.
- **Cost:** O(n) time, O(h) extra space.

## Problem

Return the outer nodes of the tree against the clock: the root, the left edge from top to bottom, all leaves from left to right, then the right edge from bottom to top.

```text
root = [1, 2, 7, 3, null, null, 8, null, 4, 9]
output = [1, 2, 3, 4, 9, 8, 7]
```

## Approach

| Way | Time | Space |
|---|---|---|
| One walk each for the left edge, the leaves and the right edge | O(n) | O(h) |

Steps for the best way:

1. Save the root, unless it is a leaf itself.
2. From the left child go down: prefer left, else right. Skip a leaf.
3. Save all leaves with a preorder walk.
4. From the right child go down: prefer right, else left. Skip a leaf.
5. Add the right edge in reverse.

## Dry run

Tree: `[1, 2, 7, 3, null, null, 8, null, 4, 9, null]`

| Part | Nodes |
|---|---|
| Root | 1 |
| Left edge | 2, 3 |
| Leaves | 4, 9 |
| Right edge, reversed | 8, 7 |

## Code

```java
class Solution {
    public List<Integer> boundary(TreeNode root) {
        List<Integer> out = new ArrayList<>();
        if (root == null) return out;
        if (!isLeaf(root)) out.add(root.val);
        for (TreeNode n = root.left; n != null; n = n.left != null ? n.left : n.right)
            if (!isLeaf(n)) out.add(n.val);
        leaves(root, out);
        Deque<Integer> right = new ArrayDeque<>();
        for (TreeNode n = root.right; n != null; n = n.right != null ? n.right : n.left)
            if (!isLeaf(n)) right.push(n.val);
        out.addAll(right);
        return out;
    }

    private boolean isLeaf(TreeNode n) {
        return n.left == null && n.right == null;
    }

    private void leaves(TreeNode n, List<Integer> out) {
        if (n == null) return;
        if (isLeaf(n)) out.add(n.val);
        leaves(n.left, out);
        leaves(n.right, out);
    }
}
```

```python
class Solution:
    def boundary(self, root):
        if not root:
            return []
        leaf = lambda n: not n.left and not n.right
        out = [] if leaf(root) else [root.val]
        node = root.left
        while node:
            if not leaf(node):
                out.append(node.val)
            node = node.left or node.right
        def leaves(n):
            if not n:
                return
            if leaf(n):
                out.append(n.val)
            leaves(n.left)
            leaves(n.right)
        leaves(root)
        right, node = [], root.right
        while node:
            if not leaf(node):
                right.append(node.val)
            node = node.right or node.left
        return out + right[::-1]
```

## Mistakes to avoid

- Saving a leaf twice, once on an edge and once as a leaf.
- Printing a single root node twice.
- Stopping the left edge when `left` is empty instead of trying `right`.

## Test yourself

### Q: Why is the right edge collected first and reversed?

We walk it from the top down, but the answer needs it from the bottom up.

### Q: Why does a preorder walk give the leaves from left to right?

It always finishes the left side before the right side.
