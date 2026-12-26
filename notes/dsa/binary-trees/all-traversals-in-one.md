---
title: Preorder, Inorder and Postorder in One Traversal
summary: One stack with a small counter gives all three orders
tags: tree, stack
problem: DSA-13-01-06
added: 2026-12-27
updated: 2026-12-27
---

![Preorder, Inorder and Postorder in One Traversal: One stack with a small counter gives all three orders](images/all-traversals-in-one-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Each node is met three times.
- **Remember:** state 1 is pre, state 2 is in, state 3 is post.
- **Cost:** O(n) time, O(h) extra space, plus the lists.

## Problem

Walk the tree once and return its inorder, preorder and postorder lists, in that order.

```text
root = [1, 3, 4, 5, 2, 7, 6]
output = [[5,3,2,1,7,4,6], [1,3,5,2,4,7,6], [5,2,3,7,6,4,1]]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Three separate traversals | O(3n) | O(h) |
| One stack of (node, state) | O(n) | O(h) |

Steps for the best way:

1. Push the root with state 1.
2. **State 1:** save to preorder, make it 2, push the left child.
3. **State 2:** save to inorder, make it 3, push the right child.
4. **State 3:** save to postorder and remove the node.
5. Every new child starts at state 1.

## Dry run

Tree: `[1, 3, 4, 5, 2, 7, 6]`

| Top | State | What happens |
|---|---|---|
| 1 | 1 | pre 1, push 3 |
| 3 | 1 | pre 3, push 5 |
| 5 | 1, 2, 3 | pre 5, in 5, post 5, removed |
| 3 | 2 | in 3, push 2 |
| 2 | 1, 2, 3 | pre 2, in 2, post 2, removed |
| 3 | 3 | post 3, removed |

## Code

```java
class Solution {
    public List<List<Integer>> treeTraversal(TreeNode root) {
        List<Integer> pre = new ArrayList<>(), in = new ArrayList<>(), post = new ArrayList<>();
        Deque<TreeNode> nodes = new ArrayDeque<>();
        Deque<Integer> states = new ArrayDeque<>();
        if (root != null) { nodes.push(root); states.push(1); }
        while (!nodes.isEmpty()) {
            TreeNode node = nodes.peek();
            int state = states.pop();
            if (state == 3) {
                post.add(node.val);
                nodes.pop();
                continue;
            }
            (state == 1 ? pre : in).add(node.val);
            states.push(state + 1);
            TreeNode child = state == 1 ? node.left : node.right;
            if (child != null) { nodes.push(child); states.push(1); }
        }
        return List.of(in, pre, post);
    }
}
```

```python
class Solution:
    def treeTraversal(self, root):
        pre, ino, post = [], [], []
        stack = [[root, 1]] if root else []
        while stack:
            node, state = stack[-1]
            if state == 3:
                post.append(node.val)
                stack.pop()
                continue
            (pre if state == 1 else ino).append(node.val)
            stack[-1][1] += 1
            child = node.left if state == 1 else node.right
            if child:
                stack.append([child, 1])
        return [ino, pre, post]
```

## Mistakes to avoid

- Popping the node at state 1, so it never comes back for its next two visits.
- Returning the lists in the wrong order: read what the question asks for.

## Test yourself

### Q: Where do the three visits come from in plain recursion?

Before the left call, between the two calls, and after the right call. The state number stands for those three moments.

### Q: Is this faster than three traversals?

The order of growth is the same. It walks the tree once and shows how recursion can be replaced by a stack.
