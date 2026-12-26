---
title: Preorder Traversal
summary: Visit the node first, then left, then right
tags: tree, dfs, stack
problem: DSA-13-01-03
added: 2026-12-27
updated: 2026-12-27
---

![Preorder Traversal: Visit the node first, then left, then right](images/preorder-traversal-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Save on arrival, stack the right child for later.
- **Remember:** push right before left, because a stack gives back the last one.
- **Cost:** O(n) time, O(h) space.

## Problem

Return the values of a binary tree in preorder: the node, its left side, then its right side.

```text
root = [1, 4, null, 4, 2]
output = [1, 4, 4, 2]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Recursion: save the node, call left, call right | O(n) | O(h) |
| One stack: pop, save, push right then left | O(n) | O(h) |

Steps for the best way:

1. Empty tree: return an empty list.
2. Push the root.
3. Pop a node and save its value.
4. Push its right child, then its left child.
5. Repeat until the stack is empty.

## Dry run

Tree: `[1, 2, 5, 3, 4, null, 6]`

| Pop | Push | Stack, top first | Saved |
|---|---|---|---|
| 1 | 5, 2 | 2, 5 | 1 |
| 2 | 4, 3 | 3, 4, 5 | 1, 2 |
| 3 | none | 4, 5 | 1, 2, 3 |
| 4 | none | 5 | 1, 2, 3, 4 |
| 5 | 6 | 6 | 1, 2, 3, 4, 5 |

## Code

```java
class Solution {
    public List<Integer> preorder(TreeNode root) {
        List<Integer> out = new ArrayList<>();
        if (root == null) return out;
        Deque<TreeNode> stack = new ArrayDeque<>();
        stack.push(root);
        while (!stack.isEmpty()) {
            TreeNode node = stack.pop();
            out.add(node.val);
            if (node.right != null) stack.push(node.right);
            if (node.left != null) stack.push(node.left);
        }
        return out;
    }
}
```

```python
class Solution:
    def preorder(self, root):
        if not root:
            return []
        out, stack = [], [root]
        while stack:
            node = stack.pop()
            out.append(node.val)
            if node.right:
                stack.append(node.right)
            if node.left:
                stack.append(node.left)
        return out
```

## Mistakes to avoid

- Pushing left first, which gives node, right, left.
- Pushing null children into a Java `ArrayDeque`: it throws an error.

## Test yourself

### Q: What do you get if you push left before right?

Node, right, left. Reversed, that is postorder, which is a handy trick.

### Q: Which order would you save to rebuild the same BST later?

Preorder: each root comes before its children, so inserting in that order gives the same shape.
