---
title: Postorder Traversal
summary: Finish both children before the node
tags: tree, dfs, stack
problem: DSA-13-01-04
added: 2026-12-27
updated: 2026-12-27
---

![Postorder Traversal: Finish both children before the node](images/postorder-traversal-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Children first, the parent last.
- **Remember:** node, right, left, then reverse the list.
- **Cost:** O(n) time, O(n) space with the output.

## Problem

Return the values of a binary tree in postorder: the left side, the right side, then the node.

```text
root = [1, 4, null, 4, 2]
output = [4, 2, 4, 1]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Recursion: call left, call right, save the node | O(n) | O(h) |
| One stack, save node then right then left, and reverse | O(n) | O(n) |

Steps for the best way:

1. Empty tree: return an empty list.
2. Push the root. Pop a node and save its value.
3. Push left, then right, so right comes out first.
4. When the stack is empty, reverse what you saved.

## Dry run

Tree: `[1, 2, 3, 4, 5, null, 6]`

| Pop | Saved so far |
|---|---|
| 1 | 1 |
| 3 | 1, 3 |
| 6 | 1, 3, 6 |
| 2 | 1, 3, 6, 2 |
| 5 then 4 | 1, 3, 6, 2, 5, 4 |
| reverse | 4, 5, 2, 6, 3, 1 |

## Code

```java
class Solution {
    public List<Integer> postorder(TreeNode root) {
        List<Integer> out = new ArrayList<>();
        if (root == null) return out;
        Deque<TreeNode> stack = new ArrayDeque<>();
        stack.push(root);
        while (!stack.isEmpty()) {
            TreeNode node = stack.pop();
            out.add(node.val);
            if (node.left != null) stack.push(node.left);
            if (node.right != null) stack.push(node.right);
        }
        Collections.reverse(out);
        return out;
    }
}
```

```python
class Solution:
    def postorder(self, root):
        if not root:
            return []
        out, stack = [], [root]
        while stack:
            node = stack.pop()
            out.append(node.val)
            if node.left:
                stack.append(node.left)
            if node.right:
                stack.append(node.right)
        return out[::-1]
```

## Mistakes to avoid

- Forgetting the final reverse.
- Using the reverse trick when work must really happen children first, such as freeing nodes.

## Test yourself

### Q: When is the reverse trick not good enough?

When you act on nodes as you visit them. The values end up in the right order, but the visits themselves were parent first.

### Q: Name three questions that are postorder underneath.

Height, diameter and maximum path sum: each node needs its children's answers.
