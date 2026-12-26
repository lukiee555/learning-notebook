---
title: Morris Inorder Traversal
summary: Inorder with no stack: borrow the empty right links
tags: tree, morris
problem: DSA-13-05-01
added: 2026-12-27
updated: 2026-12-27
---

![Morris Inorder Traversal: Inorder with no stack: borrow the empty right links](images/morris-inorder-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** A temporary thread back to the node.
- **Remember:** second time at a node means its left side is done.
- **Cost:** O(n) time, O(1) extra space.

## Problem

Return the inorder values without recursion and without a stack.

```text
root = [1, 4, null, 4, 2]
output = [4, 4, 2, 1]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Recursion or a stack | O(n) | O(h) |
| Morris, with temporary links | O(n) | O(1) |

Steps for the best way:

1. No left child: save the node and go right.
2. Else find the rightmost node of the left side, stopping if it already points back here.
3. Its right link is empty: point it to this node and go left.
4. It already points here: remove the link, save the node, go right.

## Dry run

Tree: `[4, 2, 5, 1, 3]`

| At | Left side ends at | Action |
|---|---|---|
| 4 | 3, no thread | thread 3 to 4, go left |
| 2 | 1, no thread | thread 1 to 2, go left |
| 1 | no left child | save 1, follow the thread to 2 |
| 2 | 1, thread found | cut it, save 2, go to 3 |
| 3 | no left child | save 3, follow the thread to 4 |
| 4 | 3, thread found | cut it, save 4, go to 5 |

## Code

```java
class Solution {
    public List<Integer> getInorder(TreeNode root) {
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
                prev.right = cur;
                cur = cur.left;
            } else {
                prev.right = null;
                out.add(cur.val);
                cur = cur.right;
            }
        }
        return out;
    }
}
```

```python
class Solution:
    def getInorder(self, root):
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
                prev.right = cur
                cur = cur.left
            else:
                prev.right = None
                out.append(cur.val)
                cur = cur.right
        return out
```

## Mistakes to avoid

- Leaving out `prev.right != cur`: the search then runs in a circle.
- Not cutting the thread, which leaves a damaged tree.
- Using it while another thread reads the same tree.

## Test yourself

### Q: Two nested loops, so why is it still O(n)?

Each edge is walked only a few times: once to make a thread, once to find it again, and once in the normal walk.

### Q: Where does the thread start?

At the rightmost node of the left side. That is the node just before the current one in inorder.
