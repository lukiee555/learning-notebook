---
title: Build a Tree from Postorder and Inorder
summary: Read postorder from the back and build the right side first
tags: tree, recursion, hash map
problem: DSA-13-04-03
added: 2026-12-27
updated: 2026-12-27
---

![Build a Tree from Postorder and Inorder: Read postorder from the back and build the right side first](images/build-tree-postorder-inorder-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Same split, read backwards.
- **Remember:** the last in postorder is the root, then comes the right side.
- **Cost:** O(n) time, O(n) space.

## Problem

You get the inorder and postorder lists of a tree with different values. Build the tree.

```text
inorder = [9, 3, 15, 20, 7], postorder = [9, 15, 7, 20, 3]
output = [3, 9, 20, null, null, 15, 7]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Find the root in inorder by searching | O(n²) | O(h) |
| Map of places, read postorder from the end | O(n) | O(n) |

Steps for the best way:

1. Map every inorder value to its place.
2. Take the last unused value in postorder as the root.
3. Split the inorder range at that value.
4. Build the **right** side first, then the left.

## Dry run

| Root taken | Right part | Left part |
|---|---|---|
| 3 | 15, 20, 7 | 9 |
| 20 | 7 | 15 |
| 7, then 15 | empty | empty |
| 9 | empty | empty |

## Code

```java
class Solution {
    private int next;
    private Map<Integer, Integer> place;

    public TreeNode buildTree(int[] inorder, int[] postorder) {
        next = postorder.length - 1;
        place = new HashMap<>();
        for (int i = 0; i < inorder.length; i++) place.put(inorder[i], i);
        return build(postorder, 0, next);
    }

    private TreeNode build(int[] postorder, int low, int high) {
        if (low > high) return null;
        TreeNode root = new TreeNode(postorder[next--]);
        int mid = place.get(root.val);
        root.right = build(postorder, mid + 1, high);
        root.left = build(postorder, low, mid - 1);
        return root;
    }
}
```

```python
class Solution:
    def buildTree(self, inorder, postorder):
        place = {value: i for i, value in enumerate(inorder)}
        values = postorder[:]
        def build(low, high):
            if low > high:
                return None
            root = TreeNode(values.pop())
            mid = place[root.val]
            root.right = build(mid + 1, high)
            root.left = build(low, mid - 1)
            return root
        return build(0, len(inorder) - 1)
```

## Mistakes to avoid

- Building the left side first, which hands it the right side's values.
- Swapping the two inputs: check which list comes first in the question.

## Test yourself

### Q: Why right before left here?

Postorder is left, right, root. Read backwards that is root, right, left.

### Q: What stays the same as with preorder?

The inorder split and the map. Only the reading direction and the order of the two calls change.
