---
title: Insert into a BST
summary: Search for the value and hang it where the search ends
tags: bst
problem: DSA-14-02-01
added: 2026-12-27
updated: 2026-12-27
---

![Insert into a BST: Search for the value and hang it where the search ends](images/insert-in-bst-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** A search that ends at an empty place.
- **Remember:** a new value always becomes a leaf.
- **Cost:** O(h) time, O(1) space.

## Problem

Insert a new value into a BST and return the root. The value is not in the tree yet. More than one answer can be right; adding a leaf is the simplest.

```text
root = [4, 2, 7, 1, 3], val = 5
output = [4, 2, 7, 1, 3, 5]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Recursion that returns the changed side | O(h) | O(h) |
| Loop | O(h) | O(1) |

Steps for the best way:

1. Empty tree: the new node is the root.
2. Walk left or right by comparing values.
3. The wanted side is empty: attach the new node there.
4. Return the old root.

## Dry run

Tree: `[4, 2, 7, 1, 3, 5, null]`

| At | Compare with 5 | Action |
|---|---|---|
| 4 | larger, right side exists | go to 7 |
| 7 | smaller, left is empty | attach 5 |

## Code

```java
class Solution {
    public TreeNode insertIntoBST(TreeNode root, int val) {
        TreeNode added = new TreeNode(val);
        if (root == null) return added;
        TreeNode node = root;
        while (true) {
            if (val < node.val) {
                if (node.left == null) { node.left = added; return root; }
                node = node.left;
            } else {
                if (node.right == null) { node.right = added; return root; }
                node = node.right;
            }
        }
    }
}
```

```python
class Solution:
    def insertIntoBST(self, root, val):
        added = TreeNode(val)
        if not root:
            return added
        node = root
        while True:
            if val < node.val:
                if not node.left:
                    node.left = added
                    return root
                node = node.left
            else:
                if not node.right:
                    node.right = added
                    return root
                node = node.right
```

## Mistakes to avoid

- Walking until the node is null and then losing its parent.
- Returning the last node instead of the root.

## Test yourself

### Q: Why does inserting sorted data ruin a plain BST?

Every value lands on the same side, so the tree becomes a line. Balanced trees turn themselves to avoid it.

### Q: What is the average height after random inserts?

O(log n), which is why plain BSTs often work well on shuffled data.
