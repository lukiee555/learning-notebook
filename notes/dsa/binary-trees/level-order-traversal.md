---
title: Level Order Traversal
summary: Visit a tree level by level with a queue
tags: tree, bfs, queue
problem: DSA-13-01-05
added: 2026-12-27
updated: 2026-12-27
---

![Level Order Traversal: Visit a tree level by level with a queue](images/level-order-traversal-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** A queue, one level per round.
- **Remember:** read the queue's size before the inner loop.
- **Cost:** O(n) time, O(w) space, where w is the widest level.

## Problem

Return the values of a binary tree level by level, from left to right, with one list for each level.

```text
root = [3, 9, 20, null, null, 15, 7]
output = [[3], [9, 20], [15, 7]]
```

## Approach

| Way | Time | Space |
|---|---|---|
| DFS that carries the depth and adds to list number depth | O(n) | O(h) |
| BFS with a queue, one round for each level | O(n) | O(w) |

Steps for the best way:

1. Empty root: return an empty list.
2. Put the root in a queue.
3. The queue's size now is exactly one level.
4. Take out that many nodes and save their values.
5. Add their children at the back, then save the level.

## Dry run

Tree: `[3, 9, 20, null, null, 15, 7]`

| Queue | Size | Level saved | Queue after |
|---|---|---|---|
| 3 | 1 | [3] | 9, 20 |
| 9, 20 | 2 | [9, 20] | 15, 7 |
| 15, 7 | 2 | [15, 7] | empty |

## Code

```java
class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> out = new ArrayList<>();
        if (root == null) return out;
        Queue<TreeNode> queue = new ArrayDeque<>();
        queue.add(root);
        while (!queue.isEmpty()) {
            List<Integer> level = new ArrayList<>();
            int size = queue.size();
            for (int i = 0; i < size; i++) {
                TreeNode node = queue.poll();
                level.add(node.val);
                if (node.left != null) queue.add(node.left);
                if (node.right != null) queue.add(node.right);
            }
            out.add(level);
        }
        return out;
    }
}
```

```python
from collections import deque


class Solution:
    def levelOrder(self, root):
        if not root:
            return []
        out, queue = [], deque([root])
        while queue:
            level = []
            for _ in range(len(queue)):
                node = queue.popleft()
                level.append(node.val)
                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)
            out.append(level)
        return out
```

## Mistakes to avoid

- Calling `queue.size()` in the Java loop condition: it changes while you add children.
- Using a Python list with `pop(0)`, which costs O(n) each time.

## Test yourself

### Q: Why does the size at the start of a round equal one level?

The previous round removed the whole level above and added only its children, so nothing else is in the queue.

### Q: How big can the queue get?

Up to the widest level, about n/2 nodes in a perfect tree.
