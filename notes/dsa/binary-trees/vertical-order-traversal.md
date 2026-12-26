---
title: Vertical Order Traversal
summary: Give each node a row and a column, then sort
tags: tree, bfs, sorting
problem: DSA-13-03-03
added: 2026-12-27
updated: 2026-12-27
---

![Vertical Order Traversal: Give each node a row and a column, then sort](images/vertical-order-traversal-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Coordinates, then group by column.
- **Remember:** left is column - 1, right is column + 1.
- **Cost:** O(n log n) time, O(n) space.

## Problem

The root is at row 0, column 0. A left child is one row down and one column left. A right child is one row down and one column right. Return the columns from left to right, each from top to bottom. Nodes in the same row and column are sorted by value.

```text
root = [3, 9, 20, null, null, 15, 7]
output = [[9], [3, 15], [20], [7]]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Map of column, then row, to a small heap | O(n log n) | O(n) |
| List of (column, row, value), sorted once | O(n log n) | O(n) |

Steps for the best way:

1. Walk the tree and save (column, row, value).
2. Sort the list: column, then row, then value.
3. Start a new group whenever the column changes.

## Dry run

Tree: `[3, 9, 20, null, null, 15, 7]`

| Node | Column | Row |
|---|---|---|
| 9 | -1 | 1 |
| 3 | 0 | 0 |
| 15 | 0 | 2 |
| 20 | 1 | 1 |
| 7 | 2 | 2 |

## Code

```java
class Solution {
    public List<List<Integer>> verticalTraversal(TreeNode root) {
        List<int[]> cells = new ArrayList<>();
        walk(root, 0, 0, cells);
        cells.sort((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0])
                : a[1] != b[1] ? Integer.compare(a[1], b[1]) : Integer.compare(a[2], b[2]));
        List<List<Integer>> out = new ArrayList<>();
        Integer last = null;
        for (int[] c : cells) {
            if (last == null || c[0] != last) out.add(new ArrayList<>());
            out.get(out.size() - 1).add(c[2]);
            last = c[0];
        }
        return out;
    }

    private void walk(TreeNode n, int col, int row, List<int[]> cells) {
        if (n == null) return;
        cells.add(new int[] {col, row, n.val});
        walk(n.left, col - 1, row + 1, cells);
        walk(n.right, col + 1, row + 1, cells);
    }
}
```

```python
class Solution:
    def verticalTraversal(self, root):
        cells = []
        def walk(node, col, row):
            if node:
                cells.append((col, row, node.val))
                walk(node.left, col - 1, row + 1)
                walk(node.right, col + 1, row + 1)
        walk(root, 0, 0)
        out, last = [], None
        for col, _, val in sorted(cells):
            if col != last:
                out.append([])
            out[-1].append(val)
            last = col
        return out
```

## Mistakes to avoid

- Sorting by value alone inside a column: the row comes first.
- Expecting column numbers to start at 0: they can be negative.

## Test yourself

### Q: Two nodes share row 2 and column 0. What decides their order?

Their values, smaller first.

### Q: How would you avoid sorting columns?

Track the smallest and largest column and use a map from column to list, then read the columns in number order.
