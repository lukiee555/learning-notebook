---
title: Check for a Symmetric Binary Tree
summary: The left side must be the mirror of the right side
tags: tree, recursion
problem: DSA-13-02-06
added: 2026-12-27
updated: 2026-12-27
---

![Check for a Symmetric Binary Tree: The left side must be the mirror of the right side](images/symmetric-tree-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Compare the outer pair and the inner pair.
- **Remember:** left.left with right.right, left.right with right.left.
- **Cost:** O(n) time, O(h) space.

## Problem

Return true when the tree is a mirror image of itself around its centre.

```text
root = [1, 2, 2, 3, 4, 4, 3]           gives true
root = [1, 2, 2, null, 3, null, 3]     gives false
```

## Approach

| Way | Time | Space |
|---|---|---|
| Flip one side, then check if both sides are the same | O(n) | O(h) |
| Compare mirror pairs directly | O(n) | O(h) |
| Queue of pairs, no recursion | O(n) | O(w) |

Steps for the best way:

1. An empty tree is symmetric.
2. Start with the root's two children as a pair.
3. Both empty: fine. Only one empty: false.
4. The values must be equal.
5. Check the outer pair, then the inner pair.

## Dry run

Tree: `[1, 2, 2, 3, 4, 4, 3]`

| Pair | Values | Next pairs |
|---|---|---|
| 2 and 2 | equal | (3, 3) and (4, 4) |
| 3 and 3, outer | equal | all empty |
| 4 and 4, inner | equal | all empty |

## Code

```java
class Solution {
    public boolean isSymmetric(TreeNode root) {
        return root == null || mirror(root.left, root.right);
    }

    private boolean mirror(TreeNode a, TreeNode b) {
        if (a == null || b == null) return a == b;
        return a.val == b.val
                && mirror(a.left, b.right)
                && mirror(a.right, b.left);
    }
}
```

```python
class Solution:
    def isSymmetric(self, root):
        def mirror(a, b):
            if not a or not b:
                return a is b
            return (a.val == b.val
                    and mirror(a.left, b.right)
                    and mirror(a.right, b.left))
        return not root or mirror(root.left, root.right)
```

## Mistakes to avoid

- Comparing left with left: that checks for equal sides, not mirrored ones.
- Checking whether each level reads the same both ways without marking the empty places.

## Test yourself

### Q: Can you tell from an inorder list that reads the same both ways?

No. [1,2,2,2,null,2] has the inorder 2,2,1,2,2 but is not symmetric.

### Q: How does it work without recursion?

Put pairs in a queue. Take two out, compare them, then add the outer pair and the inner pair.
