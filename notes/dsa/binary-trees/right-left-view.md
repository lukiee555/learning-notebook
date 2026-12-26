---
title: Right and Left View of a Binary Tree
summary: One node per level, seen from the side
tags: tree, dfs, bfs
problem: DSA-13-03-06
added: 2026-12-27
updated: 2026-12-27
---

![Right and Left View of a Binary Tree: One node per level, seen from the side](images/right-left-view-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** DFS, the first visit to each depth wins.
- **Remember:** right view goes right first, left view goes left first.
- **Cost:** O(n) time, O(h) space.

## Problem

Return the nodes you see when you stand on the right side of the tree, from top to bottom. The left view is the same idea from the other side.

```text
root = [1, 2, 3, null, 5, null, 4]
right view = [1, 3, 4], left view = [1, 2, 5]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Level order, take the last node of each level | O(n) | O(w) |
| DFS, right child first, save the first at each depth | O(n) | O(h) |

Steps for the best way:

1. Carry the depth, starting at 0.
2. If the depth equals the list's size, this level is new: save the node.
3. Visit the right child, then the left child.
4. For the left view, visit left before right.

## Dry run

Tree: `[1, 2, 3, null, 5, null, 4]`

| Node | Depth | List size | Saved? |
|---|---|---|---|
| 1 | 0 | 0 | yes |
| 3 | 1 | 1 | yes |
| 4 | 2 | 2 | yes |
| 2 | 1 | 3 | no |
| 5 | 2 | 3 | no |

## Code

```java
class Solution {
    public List<Integer> rightSideView(TreeNode root) {
        List<Integer> out = new ArrayList<>();
        walk(root, 0, out);
        return out;
    }

    private void walk(TreeNode node, int depth, List<Integer> out) {
        if (node == null) return;
        if (depth == out.size()) out.add(node.val);
        walk(node.right, depth + 1, out);   // swap these two lines for the left view
        walk(node.left, depth + 1, out);
    }
}
```

```python
class Solution:
    def rightSideView(self, root):
        out = []
        def walk(node, depth):
            if not node:
                return
            if depth == len(out):
                out.append(node.val)
            walk(node.right, depth + 1)  # swap these two for the left view
            walk(node.left, depth + 1)
        walk(root, 0)
        return out
```

## Mistakes to avoid

- Following only right children: a longer left side shows below them.
- Saving a node at every visit instead of once per depth.

## Test yourself

### Q: Why is `depth == out.size()` enough?

One node is saved per level, so the size is the number of levels already seen. An equal depth is the first unseen level.

### Q: Which way uses less memory on a wide tree?

DFS, with O(h). BFS holds a whole level.
