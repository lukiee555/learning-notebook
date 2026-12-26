---
title: Check If Two Trees Are Identical
summary: Walk both trees together and compare each pair
tags: tree, recursion
problem: DSA-13-02-02
added: 2026-12-27
updated: 2026-12-27
---

![Check If Two Trees Are Identical: Walk both trees together and compare each pair](images/identical-trees-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Two pointers moving in step.
- **Remember:** both empty is true, only one empty is false.
- **Cost:** O(n) time, O(h) space.

## Problem

Return true when two binary trees have the same shape and the same value at every place.

```text
p = [1, 2, 3], q = [1, 2, 3]   gives true
p = [1, 2], q = [1, null, 2]   gives false
```

## Approach

| Way | Time | Space |
|---|---|---|
| Write both out with null marks and compare | O(n) | O(n) |
| Compare pair by pair | O(n) | O(h) |

Steps for the best way:

1. Both empty: this part matches.
2. Only one empty: the shapes differ.
3. Different values: not the same.
4. Compare left with left and right with right.

## Dry run

Tree: `[1, 2, 3]`

| p | q | Result |
|---|---|---|
| 1 | 1 | equal, go on |
| 2 | empty | false |
| right side | not checked | the answer is already false |

## Code

```java
class Solution {
    public boolean isSameTree(TreeNode p, TreeNode q) {
        if (p == null || q == null) return p == q;
        return p.val == q.val
                && isSameTree(p.left, q.left)
                && isSameTree(p.right, q.right);
    }
}
```

```python
class Solution:
    def isSameTree(self, p, q):
        if not p or not q:
            return p is q
        return (p.val == q.val
                and self.isSameTree(p.left, q.left)
                and self.isSameTree(p.right, q.right))
```

## Mistakes to avoid

- Comparing one plain traversal: [1,2] and [1,null,2] give the same preorder list.
- Reading `p.val` before checking for null.

## Test yourself

### Q: Why does `p == q` cover both empty cases?

We only reach it when at least one is null, so they are equal only when both are null.

### Q: How do you check whether one tree sits inside another?

At every node of the big tree, run this check against the small one: O(n × m).
