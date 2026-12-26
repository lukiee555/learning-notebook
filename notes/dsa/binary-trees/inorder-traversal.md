---
title: Inorder Traversal
summary: Visit left, then the node, then right
tags: tree, dfs, stack
problem: DSA-13-01-02
added: 2026-12-27
updated: 2026-12-27
---

![Inorder Traversal: Visit left, then the node, then right](images/inorder-traversal-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Go left as far as you can, then step back.
- **Remember:** in a BST, inorder gives sorted values.
- **Cost:** O(n) time, O(h) space.

## Problem

Return the values of a binary tree in inorder: the whole left side, the node itself, then the whole right side.

```text
root = [1, 4, null, 4, 2]
output = [4, 4, 2, 1]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Recursion: call left, save the node, call right | O(n) | O(h) |
| Own stack: push while going left, pop, save, go right | O(n) | O(h) |
| Morris: temporary links instead of a stack | O(n) | O(1) |

Steps for the best way:

1. Start at the root with an empty stack.
2. While there is a node, push it and go left.
3. No node left? Pop one and save its value.
4. Move to its right child and repeat.
5. Stop when there is no node and the stack is empty.

## Dry run

Tree: `[4, 2, 6, 1, 3, 5, 7]`

| At | Stack | Saved |
|---|---|---|
| go left from 4 | 4, 2, 1 | nothing |
| pop 1 | 4, 2 | 1 |
| pop 2, go to 3 | 4 | 1, 2 |
| pop 3 | 4 | 1, 2, 3 |
| pop 4, go to 6 | empty | 1, 2, 3, 4 |

## Code

```java
class Solution {
    public List<Integer> inorder(TreeNode root) {
        List<Integer> out = new ArrayList<>();
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode node = root;
        while (node != null || !stack.isEmpty()) {
            while (node != null) {
                stack.push(node);
                node = node.left;
            }
            node = stack.pop();
            out.add(node.val);
            node = node.right;
        }
        return out;
    }
}
```

```python
class Solution:
    def inorder(self, root):
        out, stack, node = [], [], root
        while node or stack:
            while node:
                stack.append(node)
                node = node.left
            node = stack.pop()
            out.append(node.val)
            node = node.right
        return out
```

## Mistakes to avoid

- Checking only `!stack.isEmpty()`: the stack is empty at the start and after the root is popped.
- Forgetting to move right after a pop, which loops forever.

## Test yourself

### Q: Why does the loop need both conditions?

After the root is popped the stack can be empty while the right subtree is still waiting in `node`.

### Q: What is at most in the stack?

The nodes on one path from the root whose left side is in progress, so the height of the tree.
