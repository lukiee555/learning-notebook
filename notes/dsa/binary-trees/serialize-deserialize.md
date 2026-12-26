---
title: Serialize and Deserialize a Binary Tree
summary: Turn a tree into text and back without losing its shape
tags: tree, bfs, design
problem: DSA-13-04-04
added: 2026-12-27
updated: 2026-12-27
---

![Serialize and Deserialize a Binary Tree: Turn a tree into text and back without losing its shape](images/serialize-deserialize-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Level order with a mark for empty places.
- **Remember:** write down the missing children too.
- **Cost:** O(n) time, O(n) space, both ways.

## Problem

Design `serialize`, which turns a tree into a string, and `deserialize`, which rebuilds exactly the same tree from it.

```text
root = [2, 1, 3]
text = "2,1,3,#,#,#,#"
```

## Approach

| Way | Time | Space |
|---|---|---|
| Preorder with marks for empty nodes | O(n) | O(n) |
| Level order with marks for empty nodes | O(n) | O(n) |

Steps for the best way:

1. **Write:** take nodes from a queue in level order.
2. For an empty node write `#`. Otherwise write the value and queue both children.
3. **Read:** the first value is the root. Put it in a queue.
4. For each node in the queue, the next two values are its children.
5. Skip a `#`. Queue every real child.

## Dry run

Tree: `[2, 1, 3]`

| Node | Next two values | Queue after |
|---|---|---|
| 2 | 1, 3 | 1, 3 |
| 1 | #, # | 3 |
| 3 | #, # | empty |

## Code

```java
class Codec {
    public String serialize(TreeNode root) {
        List<String> out = new ArrayList<>();
        Queue<TreeNode> queue = new LinkedList<>();
        queue.add(root);
        while (!queue.isEmpty()) {
            TreeNode node = queue.poll();
            out.add(node == null ? "#" : String.valueOf(node.val));
            if (node == null) continue;
            queue.add(node.left);
            queue.add(node.right);
        }
        return String.join(",", out);
    }

    public TreeNode deserialize(String data) {
        String[] parts = data.split(",");
        TreeNode root = node(parts[0]);
        Queue<TreeNode> queue = new ArrayDeque<>();
        if (root != null) queue.add(root);
        for (int i = 1; !queue.isEmpty(); i += 2) {
            TreeNode parent = queue.poll();
            parent.left = node(parts[i]);
            parent.right = node(parts[i + 1]);
            if (parent.left != null) queue.add(parent.left);
            if (parent.right != null) queue.add(parent.right);
        }
        return root;
    }

    private TreeNode node(String s) {
        return s.equals("#") ? null : new TreeNode(Integer.parseInt(s));
    }
}
```

```python
from collections import deque


class Codec:
    def serialize(self, root):
        out, queue = [], deque([root])
        while queue:
            node = queue.popleft()
            out.append(str(node.val) if node else "#")
            if node:
                queue.extend((node.left, node.right))
        return ",".join(out)

    def deserialize(self, data):
        make = lambda s: None if s == "#" else TreeNode(int(s))
        values = iter(data.split(","))
        root = make(next(values))
        queue = deque([root] if root else [])
        while queue:
            node = queue.popleft()
            node.left = make(next(values))
            node.right = make(next(values))
            queue.extend(n for n in (node.left, node.right) if n)
        return root
```

## Mistakes to avoid

- Saving only the values: many trees share them.
- No separator: 1 and 23 look like 12 and 3.
- Using Java's `ArrayDeque` for the queue in `serialize`: it does not accept null.

## Test yourself

### Q: Why is one preorder list with marks enough, but without marks it is not?

The marks show exactly where each branch ends, so the shape is fixed. Without them you need a second traversal.

### Q: How do you save a BST in less space?

Write only the preorder values. The search order rebuilds the shape without marks.
