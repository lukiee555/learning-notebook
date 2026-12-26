---
title: Morris Preorder Traversal
summary: The same threads, but save the node on the way in
tags: tree, morris
problem: DSA-13-05-02
added: 2026-12-27
updated: 2026-12-27
---

![Morris Preorder Traversal: The same threads, but save the node on the way in](images/morris-preorder-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Morris, with the save moved to the first visit.
- **Remember:** one line moves, nothing else changes.
- **Cost:** O(n) time, O(1) extra space.

## Problem

Return the preorder values without recursion and without a stack.

```text
root = [1, 4, null, 4, 2]
output = [1, 4, 4, 2]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Own stack | O(n) | O(h) |
| Morris | O(n) | O(1) |

Steps for the best way:

1. No left child: save and go right.
2. Else find the end of the left side's right chain.
3. No thread yet: **save the node**, make the thread, go left.
4. Thread found: cut it and go right. Do not save again.

## Dry run

Tree: `[1, 2, 5, 3, 4]`

| At | Thread? | Saved |
|---|---|---|
| 1 | make 4 to 1 | 1 |
| 2 | make 3 to 2 | 1, 2 |
| 3 | no left child | 1, 2, 3 |
| 2 | cut | no change |
| 4 | no left child | 1, 2, 3, 4 |
| 1 | cut, go to 5 | then 5 |

## Code

```java
class Solution {
    public List<Integer> preorder(TreeNode root) {
        List<Integer> out = new ArrayList<>();
        TreeNode cur = root;
        while (cur != null) {
            if (cur.left == null) {
                out.add(cur.val);
                cur = cur.right;
                continue;
            }
            TreeNode prev = cur.left;
            while (prev.right != null && prev.right != cur) prev = prev.right;
            if (prev.right == null) {
                out.add(cur.val);          // first visit: this is preorder
                prev.right = cur;
                cur = cur.left;
            } else {
                prev.right = null;
                cur = cur.right;
            }
        }
        return out;
    }
}
```

```python
class Solution:
    def preorder(self, root):
        out, cur = [], root
        while cur:
            if not cur.left:
                out.append(cur.val)
                cur = cur.right
                continue
            prev = cur.left
            while prev.right and prev.right is not cur:
                prev = prev.right
            if not prev.right:
                out.append(cur.val)  # first visit: this is preorder
                prev.right = cur
                cur = cur.left
            else:
                prev.right = None
                cur = cur.right
        return out
```

## Mistakes to avoid

- Saving at both visits, so nodes with a left child appear twice.
- Saving at the second visit, which gives inorder.

## Test yourself

### Q: Which single line differs from Morris inorder?

The save moves from the branch that cuts the thread to the branch that makes it.

### Q: Can Morris give postorder?

Yes, but it is harder: you must read the right edge of each left side in reverse.
