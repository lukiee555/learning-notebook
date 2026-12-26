---
title: Build a Tree from Preorder and Inorder
summary: Preorder names the root, inorder splits the sides
tags: tree, recursion, hash map
problem: DSA-13-04-02
added: 2026-12-27
updated: 2026-12-27
---

![Build a Tree from Preorder and Inorder: Preorder names the root, inorder splits the sides](images/build-tree-preorder-inorder-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Divide and build.
- **Remember:** the first in preorder is the root.
- **Cost:** O(n) time, O(n) space.

## Problem

You get the preorder and inorder lists of a tree with different values. Build the tree.

```text
preorder = [3, 9, 20, 15, 7], inorder = [9, 3, 15, 20, 7]
output = [3, 9, 20, null, null, 15, 7]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Search for the root in inorder each time | O(n²) | O(h) |
| Map from value to its place in inorder | O(n) | O(n) |

Steps for the best way:

1. Save each value's place in inorder.
2. Take the next value in preorder: it is the root.
3. In inorder, everything left of it is the left side.
4. Build the left side, then the right side.
5. An empty range means no node.

## Dry run

| Next root | Left part of inorder | Right part |
|---|---|---|
| 3 | 9 | 15, 20, 7 |
| 9 | empty | empty |
| 20 | 15 | 7 |
| 15, then 7 | empty | empty |

## Code

```java
class Solution {
    private int next;
    private Map<Integer, Integer> place;

    public TreeNode buildTree(int[] preorder, int[] inorder) {
        next = 0;
        place = new HashMap<>();
        for (int i = 0; i < inorder.length; i++) place.put(inorder[i], i);
        return build(preorder, 0, inorder.length - 1);
    }

    private TreeNode build(int[] preorder, int low, int high) {
        if (low > high) return null;
        TreeNode root = new TreeNode(preorder[next++]);
        int mid = place.get(root.val);
        root.left = build(preorder, low, mid - 1);
        root.right = build(preorder, mid + 1, high);
        return root;
    }
}
```

```python
class Solution:
    def buildTree(self, preorder, inorder):
        place = {value: i for i, value in enumerate(inorder)}
        values = iter(preorder)
        def build(low, high):
            if low > high:
                return None
            root = TreeNode(next(values))
            mid = place[root.val]
            root.left = build(low, mid - 1)
            root.right = build(mid + 1, high)
            return root
        return build(0, len(inorder) - 1)
```

## Mistakes to avoid

- Building the right side first: preorder lists the left side first.
- Cutting the lists into new ones in every call: O(n²) copying.
- Expecting it to work with repeated values.

## Test yourself

### Q: Why must all values be different?

With repeats you can't tell which place in inorder is the root, so several trees fit.

### Q: Are preorder and postorder enough without inorder?

Not always. When a node has one child, you can't tell whether it is the left or the right one.
