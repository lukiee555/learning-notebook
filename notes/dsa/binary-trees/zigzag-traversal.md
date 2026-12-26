---
title: Zigzag Level Order Traversal
summary: Level order that changes direction every level
tags: tree, bfs, queue
problem: DSA-13-03-01
added: 2026-12-27
updated: 2026-12-27
---

![Zigzag Level Order Traversal: Level order that changes direction every level](images/zigzag-traversal-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Normal BFS, flip how you save.
- **Remember:** never change the queue order, only the place you write to.
- **Cost:** O(n) time, O(w) space.

## Problem

Return the values level by level: the first level left to right, the next right to left, and so on.

```text
root = [1, 2, 3, null, 4, 8, 5]
output = [[1], [3, 2], [4, 8, 5]]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Level order, then reverse every second list | O(n) | O(n) |
| Fill a fixed list from the front or the back | O(n) | O(w) |

Steps for the best way:

1. Do a normal level order with a queue.
2. Make a list of `size` places for the level.
3. Left to right: node i goes to place i.
4. Right to left: node i goes to place size - 1 - i.
5. Flip the direction after each level.

## Dry run

Tree: `[1, 2, 3, null, 4, 8, 5]`

| Level | Direction | Out of the queue | Saved |
|---|---|---|---|
| 0 | left to right | 1 | [1] |
| 1 | right to left | 2, 3 | [3, 2] |
| 2 | left to right | 4, 8, 5 | [4, 8, 5] |

## Code

```java
class Solution {
    public List<List<Integer>> zigzagLevelOrder(TreeNode root) {
        List<List<Integer>> out = new ArrayList<>();
        if (root == null) return out;
        Queue<TreeNode> queue = new ArrayDeque<>();
        queue.add(root);
        boolean leftToRight = true;
        while (!queue.isEmpty()) {
            int size = queue.size();
            Integer[] row = new Integer[size];
            for (int i = 0; i < size; i++) {
                TreeNode node = queue.poll();
                row[leftToRight ? i : size - 1 - i] = node.val;
                if (node.left != null) queue.add(node.left);
                if (node.right != null) queue.add(node.right);
            }
            out.add(Arrays.asList(row));
            leftToRight = !leftToRight;
        }
        return out;
    }
}
```

```python
from collections import deque


class Solution:
    def zigzagLevelOrder(self, root):
        if not root:
            return []
        out, queue, left_to_right = [], deque([root]), True
        while queue:
            size = len(queue)
            row = [0] * size
            for i in range(size):
                node = queue.popleft()
                row[i if left_to_right else size - 1 - i] = node.val
                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)
            out.append(row)
            left_to_right = not left_to_right
        return out
```

## Mistakes to avoid

- Adding the right child first on odd levels, which breaks the order of later levels.
- Flipping the direction inside the inner loop.

## Test yourself

### Q: Why keep the queue in normal order?

The next level depends on it. If the parents are mixed up, their children come out in the wrong places.

### Q: What is the cost of inserting at the front of a Java `ArrayList`?

O(size) each time, so a wide level costs O(size²). Writing to a known place is O(1).
