---
title: Bottom View of a Binary Tree
summary: The last node met in each column
tags: tree, bfs, hash map
problem: DSA-13-03-05
added: 2026-12-27
updated: 2026-12-27
---

![Bottom View of a Binary Tree: The last node met in each column](images/bottom-view-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** BFS with a column number, always overwrite.
- **Remember:** same walk as the top view, but the last one wins.
- **Cost:** O(n) time, O(n) space.

## Problem

Return the nodes you see from below, from the leftmost column to the rightmost. If two nodes are in the same row and column, take the one that comes later in level order.

```text
root = [20, 8, 22, 5, 3, null, 25, null, null, 10, 14]
output = [5, 10, 3, 14, 25]
```

## Approach

| Way | Time | Space |
|---|---|---|
| DFS that compares depth, later wins a tie | O(n) | O(n) |
| BFS, overwrite the column every time | O(n) | O(n) |

Steps for the best way:

1. Queue the root with column 0.
2. For each node write `last[column] = value`.
3. Queue the children with column - 1 and column + 1.
4. Read the columns in order.

## Dry run

Tree: `[20, 8, 22, 5, 3, null, 25, null, null, 10, 14]`

| Column | Written over time | Final |
|---|---|---|
| -2 | 5 | 5 |
| -1 | 8, 10 | 10 |
| 0 | 20, 3 | 3 |
| 1 | 22, 14 | 14 |
| 2 | 25 | 25 |

## Code

```java
class Solution {
    public List<Integer> bottomView(TreeNode root) {
        if (root == null) return new ArrayList<>();
        Map<Integer, Integer> last = new TreeMap<>();
        Queue<TreeNode> nodes = new ArrayDeque<>();
        Queue<Integer> cols = new ArrayDeque<>();
        nodes.add(root); cols.add(0);
        while (!nodes.isEmpty()) {
            TreeNode node = nodes.poll();
            int col = cols.poll();
            last.put(col, node.val);
            if (node.left != null) { nodes.add(node.left); cols.add(col - 1); }
            if (node.right != null) { nodes.add(node.right); cols.add(col + 1); }
        }
        return new ArrayList<>(last.values());
    }
}
```

```python
from collections import deque


class Solution:
    def bottomView(self, root):
        if not root:
            return []
        last, queue = {}, deque([(root, 0)])
        while queue:
            node, col = queue.popleft()
            last[col] = node.val
            if node.left:
                queue.append((node.left, col - 1))
            if node.right:
                queue.append((node.right, col + 1))
        return [last[c] for c in sorted(last)]
```

## Mistakes to avoid

- Thinking only leaves show: 3 shows here because nothing is below it in its column.
- Using DFS without comparing depths.

## Test yourself

### Q: What single change turns the top view into the bottom view?

Overwrite the column every time instead of saving it only once.

### Q: What does the `TreeMap` cost?

O(log k) for each write, with k columns. Tracking the smallest and largest column avoids it.
