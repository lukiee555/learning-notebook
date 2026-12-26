---
title: Kth Smallest and Largest in a BST
summary: Count nodes in sorted order and stop at k
tags: bst, inorder
problem: DSA-14-02-03
added: 2026-12-27
updated: 2026-12-27
---

![Kth Smallest and Largest in a BST: Count nodes in sorted order and stop at k](images/kth-smallest-largest-bst-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Inorder is sorted, so count while you walk.
- **Remember:** left first for smallest, right first for largest.
- **Cost:** O(h + k) time, O(h) space.

## Problem

Return the kth smallest and the kth largest value of a BST, counting from 1.

```text
root = [3, 1, 4, null, 2], k = 1
output = [1, 4]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Save the whole inorder list | O(n) | O(n) |
| Walk with a counter and stop early | O(h + k) | O(h) |

Steps for the best way:

1. Walk inorder with a stack.
2. At each node taken out, reduce k by 1.
3. At 0, this node is the kth smallest.
4. Repeat with left and right swapped for the kth largest.

## Dry run

The tree is `[3, 1, 4, null, 2]`, now with k = 2.

| Walk, k = 2 | 1st | 2nd |
|---|---|---|
| Smallest: left first | 1 | 2 |
| Largest: right first | 4 | 3 |

## Code

```java
class Solution {
    public List<Integer> kLargesSmall(TreeNode root, int k) {
        return List.of(kth(root, k, true), kth(root, k, false));
    }

    private int kth(TreeNode node, int k, boolean small) {
        Deque<TreeNode> stack = new ArrayDeque<>();
        while (true) {
            while (node != null) {
                stack.push(node);
                node = small ? node.left : node.right;
            }
            node = stack.pop();
            if (--k == 0) return node.val;
            node = small ? node.right : node.left;
        }
    }
}
```

```python
class Solution:
    def kLargesSmall(self, root, k):
        def kth(node, k, first, second):
            stack = []
            while True:
                while node:
                    stack.append(node)
                    node = getattr(node, first)
                node = stack.pop()
                k -= 1
                if k == 0:
                    return node.val
                node = getattr(node, second)
        return [kth(root, k, "left", "right"), kth(root, k, "right", "left")]
```

## Mistakes to avoid

- Counting on the way down, which is preorder and not sorted.
- Walking on after the answer is found.

## Test yourself

### Q: How would you answer many kth questions on a changing tree?

Store in each node how many nodes are below it. Then every question takes O(h).

### Q: With the full sorted list, where is the kth largest?

At index n - k, counting from 0.
