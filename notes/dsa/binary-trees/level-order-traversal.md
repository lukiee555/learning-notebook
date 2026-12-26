---
title: Level Order Traversal
summary: Visit a binary tree level by level with a queue. Sample note that shows how a DSA note looks.
tags: Sample note, BFS, Queue
problem: DSA-13-01-05
added: 2026-12-27
updated: 2026-12-27
---

![Level order traversal: the tree split into levels, the queue steps, a dry run, the code, costs and mistakes](images/level-order-traversal-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** breadth-first search. The words "level by level", "row by row" or "nearest first" point to a queue.
- **Remember:** store the queue's size before the inner loop. That number is exactly one level.
- **Cost:** O(n) time, O(w) extra space, where w is the widest level (up to about n/2).

## Problem

Given the root of a binary tree, return its values level by level, left to right.

```
        3
       / \
      9   20
         /  \
        15   7

answer: [[3], [9, 20], [15, 7]]
```

## Approach

1. If the root is empty, return an empty list.
2. Put the root in a queue.
3. While the queue has nodes, read its size. Those nodes are the current level.
4. Take out that many nodes, save their values, and add their children to the back.
5. Add the finished level to the answer.

## Dry run

| Queue at the start | Size | Level saved | Queue after |
|---|---|---|---|
| 3 | 1 | [3] | 9, 20 |
| 9, 20 | 2 | [9, 20] | 15, 7 |
| 15, 7 | 2 | [15, 7] | empty |

## Code

```java
class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> levels = new ArrayList<>();
        if (root == null) return levels;

        Queue<TreeNode> queue = new ArrayDeque<>();
        queue.offer(root);
        while (!queue.isEmpty()) {
            int size = queue.size();            // nodes in this level
            List<Integer> level = new ArrayList<>(size);
            for (int i = 0; i < size; i++) {
                TreeNode node = queue.poll();
                level.add(node.val);
                if (node.left != null) queue.offer(node.left);
                if (node.right != null) queue.offer(node.right);
            }
            levels.add(level);
        }
        return levels;
    }
}
```

```python
from collections import deque

class Solution:
    def levelOrder(self, root):
        if not root:
            return []

        levels, queue = [], deque([root])
        while queue:
            level = []
            for _ in range(len(queue)):         # nodes in this level
                node = queue.popleft()
                level.append(node.val)
                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)
            levels.append(level)
        return levels
```

## Mistakes to avoid

- **Reading `queue.size()` inside the Java loop condition:** it grows while you add children, so levels get mixed.
- **Using a Python list with `pop(0)`:** each removal is O(n). Use `deque`.
- **Forgetting the empty tree:** the first `poll` gives nothing to read.

## Test yourself

### Q: Why is the space O(w) and not O(h)?

The queue holds at most two neighbouring levels, so it depends on the width. Recursion depth, not a queue, depends on the height.

### Q: How would you do it with recursion?

Go depth-first and pass the depth. When the depth equals the number of lists so far, start a new list, then add the value to the list at that depth.

### Q: Which questions need only a small change to this code?

Zigzag order (reverse every second level), right side view (keep the last value of each level), and maximum width (store positions).
