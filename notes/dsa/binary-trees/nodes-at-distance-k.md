---
title: All Nodes at Distance K
summary: Add links to parents, then spread out from the target
tags: tree, bfs, hash map
problem: DSA-13-03-10
added: 2026-12-27
updated: 2026-12-27
---

![All Nodes at Distance K: Add links to parents, then spread out from the target](images/nodes-at-distance-k-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Treat the tree as a graph.
- **Remember:** a node has three neighbours: left, right and parent.
- **Cost:** O(n) time, O(n) space.

## Problem

Return the values of all nodes that are exactly `k` steps from the target node, in any order.

```text
root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], target = 5, k = 2
output = [7, 4, 1]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Parent map, then BFS from the target | O(n) | O(n) |
| Recursion that returns the distance to the target | O(n) | O(h) |

Steps for the best way:

1. Walk the tree once and save every node's parent.
2. Start a BFS at the target and mark it as seen.
3. In each round move to unseen left, right and parent.
4. After k rounds, the queue holds the answer.

## Dry run

Tree: `[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4]`

| Round | Queue | Seen so far |
|---|---|---|
| 0 | 5 | 5 |
| 1 | 6, 2, 3 | 5, 6, 2, 3 |
| 2 | 7, 4, 1 | the answer |

## Code

```java
class Solution {
    public List<Integer> distanceK(TreeNode root, TreeNode target, int k) {
        Map<TreeNode, TreeNode> parent = new HashMap<>();
        link(root, null, parent);
        Queue<TreeNode> queue = new ArrayDeque<>();
        Set<TreeNode> seen = new HashSet<>();
        queue.add(target); seen.add(target);
        for (int step = 0; step < k && !queue.isEmpty(); step++) {
            for (int size = queue.size(); size > 0; size--) {
                TreeNode node = queue.poll();
                TreeNode[] next = {node.left, node.right, parent.get(node)};
                for (TreeNode n : next) if (n != null && seen.add(n)) queue.add(n);
            }
        }
        List<Integer> out = new ArrayList<>();
        for (TreeNode n : queue) out.add(n.val);
        return out;
    }

    private void link(TreeNode node, TreeNode up, Map<TreeNode, TreeNode> parent) {
        if (node == null) return;
        parent.put(node, up);
        link(node.left, node, parent);
        link(node.right, node, parent);
    }
}
```

```python
class Solution:
    def distanceK(self, root, target, k):
        parent = {}
        def link(node, up):
            if node:
                parent[node] = up
                link(node.left, node)
                link(node.right, node)
        link(root, None)
        queue, seen = [target], {target}
        for _ in range(k):
            following = []
            for node in queue:
                for n in (node.left, node.right, parent[node]):
                    if n and n not in seen:
                        seen.add(n)
                        following.append(n)
            queue = following
        return [node.val for node in queue]
```

## Mistakes to avoid

- Searching only below the target: the answer can be above it.
- No seen set, so the search walks back and forth between parent and child.

## Test yourself

### Q: Why is a set of nodes safer than a set of values?

Two nodes can hold the same value.

### Q: How does the recursive way avoid the map?

Each call returns how far the target is below it. An ancestor at distance d then searches its other side for nodes at k - d - 1.
