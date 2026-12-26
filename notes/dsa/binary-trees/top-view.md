---
title: Top View of a Binary Tree
summary: The first node met in each column
tags: tree, bfs, hash map
problem: DSA-13-03-04
added: 2026-12-27
updated: 2026-12-27
---

![Top View of a Binary Tree: The first node met in each column](images/top-view-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** BFS with a column number.
- **Remember:** save a column only once.
- **Cost:** O(n) time, O(n) space.

## Problem

Return the nodes you see when you look at the tree from above, from the leftmost column to the rightmost.

```text
root = [1, 2, 3, 4, 5, 6, 7]
output = [4, 2, 1, 3, 7]
```

## Approach

| Way | Time | Space |
|---|---|---|
| DFS that also compares depth | O(n log n) | O(n) |
| BFS, keep the first node of each column | O(n) | O(n) |

Steps for the best way:

1. Put (root, column 0) in a queue.
2. Take a node. If its column is new, save it.
3. Left child gets column - 1, right child column + 1.
4. Read the saved nodes from the smallest column to the largest.

## Dry run

Tree: `[1, 2, 3, 4, 5, 6, 7]`

| Node | Column | Saved? |
|---|---|---|
| 1 | 0 | yes |
| 2 | -1 | yes |
| 3 | 1 | yes |
| 4 | -2 | yes |
| 5 and 6 | 0 | no, 1 is above them |
| 7 | 2 | yes |

## Code

```java
class Solution {
    public List<Integer> topView(TreeNode root) {
        List<Integer> out = new ArrayList<>();
        if (root == null) return out;
        Map<Integer, Integer> first = new HashMap<>();
        Queue<TreeNode> nodes = new ArrayDeque<>();
        Queue<Integer> cols = new ArrayDeque<>();
        nodes.add(root); cols.add(0);
        int low = 0, high = 0;
        while (!nodes.isEmpty()) {
            TreeNode node = nodes.poll();
            int col = cols.poll();
            first.putIfAbsent(col, node.val);
            low = Math.min(low, col); high = Math.max(high, col);
            if (node.left != null) { nodes.add(node.left); cols.add(col - 1); }
            if (node.right != null) { nodes.add(node.right); cols.add(col + 1); }
        }
        for (int c = low; c <= high; c++) out.add(first.get(c));
        return out;
    }
}
```

```python
from collections import deque


class Solution:
    def topView(self, root):
        if not root:
            return []
        first, queue = {}, deque([(root, 0)])
        while queue:
            node, col = queue.popleft()
            first.setdefault(col, node.val)
            if node.left:
                queue.append((node.left, col - 1))
            if node.right:
                queue.append((node.right, col + 1))
        return [first[c] for c in range(min(first), max(first) + 1)]
```

## Mistakes to avoid

- Plain DFS: it can reach a deep node in a column before a higher one.
- Overwriting a column that is already saved.

## Test yourself

### Q: Why does BFS make the first visit correct?

It goes level by level, so the first node in a column is the highest one.

### Q: Why is there no gap between the smallest and largest column?

Each step moves one column, so every column on the way has a node.
