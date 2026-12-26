---
title: Maximum Width of a Binary Tree
summary: Number the places as if the tree were full
tags: tree, bfs, queue
problem: DSA-13-03-09
added: 2026-12-27
updated: 2026-12-27
---

![Maximum Width of a Binary Tree: Number the places as if the tree were full](images/maximum-width-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** BFS with positions: 2i + 1 and 2i + 2.
- **Remember:** width = last - first + 1, gaps included.
- **Cost:** O(n) time, O(w) space.

## Problem

The width of a level is the distance between its first and last real nodes, counting the empty places between them. Return the largest width.

```text
root = [1, 3, 2, 5, 3, null, 9]
output = 4, from 5 to 9 on the last level
```

## Approach

| Way | Time | Space |
|---|---|---|
| Fill in the empty nodes and count | O(2^h) | O(2^h) |
| BFS that stores each node's position | O(n) | O(w) |

Steps for the best way:

1. Queue the root with position 0.
2. At each level, note the first position.
3. Take that first position away from all others, so the numbers stay small.
4. Children get 2i + 1 and 2i + 2.
5. Width is the last position - the first + 1.

## Dry run

Tree: `[1, 3, 2, 5, 3, null, 9]`

| Level | Positions | After taking away the first | Width |
|---|---|---|---|
| 0 | 0 | 0 | 1 |
| 1 | 1, 2 | 0, 1 | 2 |
| 2 | 1, 2, 4 | 0, 1, 3 | 4 |

## Code

```java
class Solution {
    public int widthOfBinaryTree(TreeNode root) {
        if (root == null) return 0;
        Queue<TreeNode> nodes = new ArrayDeque<>();
        Queue<Integer> places = new ArrayDeque<>();
        nodes.add(root); places.add(0);
        int best = 0;
        while (!nodes.isEmpty()) {
            int size = nodes.size(), first = places.peek(), i = 0;
            for (int k = 0; k < size; k++) {
                TreeNode node = nodes.poll();
                i = places.poll() - first;
                if (node.left != null) { nodes.add(node.left); places.add(2 * i + 1); }
                if (node.right != null) { nodes.add(node.right); places.add(2 * i + 2); }
            }
            best = Math.max(best, i + 1);
        }
        return best;
    }
}
```

```python
from collections import deque


class Solution:
    def widthOfBinaryTree(self, root):
        if not root:
            return 0
        best, queue = 0, deque([(root, 0)])
        while queue:
            first, last = queue[0][1], queue[-1][1]
            best = max(best, last - first + 1)
            for _ in range(len(queue)):
                node, i = queue.popleft()
                i -= first
                if node.left:
                    queue.append((node.left, 2 * i + 1))
                if node.right:
                    queue.append((node.right, 2 * i + 2))
        return best
```

## Mistakes to avoid

- Counting only the nodes in a level: gaps between them count too.
- Not taking away the first position, so numbers double each level and overflow in Java.

## Test yourself

### Q: Why is it safe to take away the first position?

Every node of the level moves by the same amount, so the distances between them stay the same.

### Q: Why can Python skip that step?

Its integers do not overflow. Large numbers still get slower on a deep tree.
