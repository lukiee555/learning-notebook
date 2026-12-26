---
title: Delete a Node in a BST
summary: Join the two sides that are left behind
tags: bst
problem: DSA-14-02-02
added: 2026-12-27
updated: 2026-12-27
---

![Delete a Node in a BST: Join the two sides that are left behind](images/delete-from-bst-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Find it, then join its children.
- **Remember:** the left side goes under the smallest node of the right side.
- **Cost:** O(h) time, O(1) space.

## Problem

Remove the node with value `key`, keep the BST order and return the root. If the key is missing, the tree stays the same.

```text
root = [5, 3, 6, 2, 4, null, 7], key = 3
one right output = [5, 4, 6, 2, null, null, 7]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Copy the next larger value into the node, delete that one | O(h) | O(h) |
| Join the two sides by moving links | O(h) | O(1) |

Steps for the best way:

1. Walk down to the key and remember its parent.
2. No left child: the right child takes the place.
3. No right child: the left child takes the place.
4. Both: hang the left side under the leftmost node of the right side. The right child moves up.
5. Link the parent to the new top.

## Dry run

Tree: `[5, 3, 6, 2, 4, null, 7]`

| What | Value |
|---|---|
| Node to delete | 3, parent 5 |
| Right side | 4, its leftmost node is 4 |
| Hang the left side | 4.left = 2 |
| Parent link | 5.left = 4 |

## Code

```java
class Solution {
    public TreeNode deleteNode(TreeNode root, int key) {
        TreeNode parent = null, node = root;
        while (node != null && node.val != key) {
            parent = node;
            node = key < node.val ? node.left : node.right;
        }
        if (node == null) return root;
        TreeNode joined = join(node.left, node.right);
        if (parent == null) return joined;
        if (parent.left == node) parent.left = joined;
        else parent.right = joined;
        return root;
    }

    private TreeNode join(TreeNode left, TreeNode right) {
        if (left == null) return right;
        if (right == null) return left;
        TreeNode smallest = right;
        while (smallest.left != null) smallest = smallest.left;
        smallest.left = left;
        return right;
    }
}
```

```python
class Solution:
    def deleteNode(self, root, key):
        def join(left, right):
            if not left or not right:
                return left or right
            smallest = right
            while smallest.left:
                smallest = smallest.left
            smallest.left = left
            return right
        parent, node = None, root
        while node and node.val != key:
            parent, node = node, node.left if key < node.val else node.right
        if not node:
            return root
        joined = join(node.left, node.right)
        if not parent:
            return joined
        if parent.left is node:
            parent.left = joined
        else:
            parent.right = joined
        return root
```

## Mistakes to avoid

- Forgetting that the root itself may be deleted.
- Losing the left side when both children exist.
- Not linking the parent to the new top.

## Test yourself

### Q: Why may the left side hang under the smallest node on the right?

Everything on the left is smaller than everything on the right, so it fits to the left of the smallest one.

### Q: What is the drawback of joining by links?

The tree can get taller, because one side hangs at the bottom of the other. Copying the next larger value keeps the height in check.
