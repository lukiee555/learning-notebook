---
title: Root to Leaf Paths
summary: Carry the path down and undo it on the way back
tags: tree, dfs, backtracking
problem: DSA-13-03-07
added: 2026-12-27
updated: 2026-12-27
---

![Root to Leaf Paths: Carry the path down and undo it on the way back](images/root-to-leaf-paths-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Add, explore, remove.
- **Remember:** save a copy of the path, never the path itself.
- **Cost:** O(n × h) time for the copies, O(h) space.

## Problem

Return every path from the root to a leaf.

```text
root = [1, 2, 3, null, 5, null, 4]
output = [[1, 2, 5], [1, 3, 4]]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Give every call its own new list | O(n × h) | O(n × h) |
| One shared list with backtracking | O(n × h) | O(h) |

Steps for the best way:

1. Empty node: return.
2. Add the node to the path.
3. At a leaf, save a copy of the path.
4. Otherwise go left, then right.
5. Remove the node before returning.

## Dry run

Tree: `[1, 2, 3, null, 5, null, 4]`

| At | Path | Saved |
|---|---|---|
| 1 | 1 | none |
| 2 | 1, 2 | none |
| 5, leaf | 1, 2, 5 | [1,2,5] |
| back to 1 | 1 | remove 5 and 2 |
| 4, leaf | 1, 3, 4 | [1,3,4] |

## Code

```java
class Solution {
    public List<List<Integer>> allRootToLeaf(TreeNode root) {
        List<List<Integer>> out = new ArrayList<>();
        walk(root, new ArrayList<>(), out);
        return out;
    }

    private void walk(TreeNode node, List<Integer> path, List<List<Integer>> out) {
        if (node == null) return;
        path.add(node.val);
        if (node.left == null && node.right == null) out.add(new ArrayList<>(path));
        walk(node.left, path, out);
        walk(node.right, path, out);
        path.remove(path.size() - 1);
    }
}
```

```python
class Solution:
    def allRootToLeaf(self, root):
        out, path = [], []
        def walk(node):
            if not node:
                return
            path.append(node.val)
            if not node.left and not node.right:
                out.append(path[:])
            walk(node.left)
            walk(node.right)
            path.pop()
        walk(root)
        return out
```

## Mistakes to avoid

- Saving `path` without copying: all answers end up empty.
- Returning at the leaf before removing it from the path.

## Test yourself

### Q: How do you find the path to one given node?

Return true when the node is found, and remove a node from the path only when both sides return false.

### Q: Why is this backtracking?

Each call changes the shared path, explores, and puts it back as it was.
