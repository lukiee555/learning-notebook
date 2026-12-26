---
title: Minimum Time to Burn a Binary Tree
summary: Fire spreads to all neighbours each second: count the rounds
tags: tree, bfs
problem: DSA-13-03-11
added: 2026-12-27
updated: 2026-12-27
---

![Minimum Time to Burn a Binary Tree: Fire spreads to all neighbours each second: count the rounds](images/burn-binary-tree-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** BFS from one node, answer is the last round.
- **Remember:** it is the distance to the farthest node.
- **Cost:** O(n) time, O(h) space with the one-walk way.

## Problem

A node is set on fire. Each second the fire moves to its children and its parent. Return how many seconds it takes to burn the whole tree. All values are different.

```text
root = [1, 2, 3, 4, null, 5, 6, null, 7], start = 1
output = 3, because 7 burns last
```

## Approach

| Way | Time | Space |
|---|---|---|
| Parent map, then count BFS rounds | O(n) | O(n) |
| One walk that returns height or distance to the fire | O(n) | O(h) |

Steps for the best way:

1. Return the height for a part without the fire.
2. Return minus the distance for a part that holds it.
3. At the start node, the time is the deeper child's height. Return -1.
4. Above it: time = distance to the fire + height of the other side.
5. Keep the largest time.

## Dry run

Tree: `[1, 2, 3, 4, null, 5, 6, null, 7, null, null, null, null]`

| Second | Burning now |
|---|---|
| 0 | 1 |
| 1 | 2, 3 |
| 2 | 4, 5, 6 |
| 3 | 7 |

## Code

```java
class Solution {
    private int best;

    public int timeToBurnTree(TreeNode root, int start) {
        best = 0;
        walk(root, start);
        return best;
    }

    // Height when the fire is not in this part, otherwise minus the distance to it.
    private int walk(TreeNode node, int start) {
        if (node == null) return 0;
        int left = walk(node.left, start), right = walk(node.right, start);
        if (node.val == start) {
            best = Math.max(left, right);
            return -1;
        }
        if (left >= 0 && right >= 0) return 1 + Math.max(left, right);
        int distance = -Math.min(left, right);
        best = Math.max(best, distance + Math.max(left, right));
        return -(distance + 1);
    }
}
```

```python
class Solution:
    def timeToBurnTree(self, root, start):
        best = 0
        def walk(node):  # height, or minus the distance to the fire
            nonlocal best
            if not node:
                return 0
            left, right = walk(node.left), walk(node.right)
            if node.val == start:
                best = max(left, right)
                return -1
            if left >= 0 and right >= 0:
                return 1 + max(left, right)
            distance = -min(left, right)
            best = max(best, distance + max(left, right))
            return -(distance + 1)
        walk(root)
        return best
```

## Mistakes to avoid

- Counting an extra second after the last node has burnt.
- Forgetting that fire also moves up.

## Test yourself

### Q: Why is the answer a distance and not a number of nodes?

Each second the fire moves one edge in every direction, so the farthest node decides the time.

### Q: Which way should you explain first?

The parent map with BFS, because it is easy to follow. Then offer the one-walk way to save memory.
