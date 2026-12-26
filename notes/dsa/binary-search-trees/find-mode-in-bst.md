---
title: Find Mode in a BST
summary: Equal values sit next to each other in inorder
tags: bst, inorder
after: DSA-14-02-04
link: https://leetcode.com/problems/find-mode-in-binary-search-tree/
added: 2026-12-27
updated: 2026-12-27
---

![Find Mode in a BST: Equal values sit next to each other in inorder](images/find-mode-in-bst-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Count runs while walking inorder.
- **Remember:** compare each value only with the one before it.
- **Cost:** O(n) time, O(h) space plus the answer.

## Problem

A BST may hold repeated values. Return the value or values that appear most often, in any order.

```text
root = [1, null, 2, 2]
output = [2]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Count every value in a hash map | O(n) | O(n) |
| Inorder with a run counter | O(n) | O(h) |

Steps for the best way:

1. Walk inorder and keep the previous value.
2. Same as before: count + 1. Otherwise count = 1.
3. Larger than the best: start a new answer list.
4. Equal to the best: add this value.

## Dry run

Tree: `[1, null, 2, 2, null]`

| Value | Count | Best | Answer |
|---|---|---|---|
| 1 | 1 | 1 | [1] |
| 2 | 1 | 1 | [1, 2] |
| 2 | 2 | 2 | [2] |

## Code

```java
class Solution {
    private Integer prev;
    private int count, best;
    private List<Integer> modes;

    public int[] findMode(TreeNode root) {
        prev = null; count = 0; best = 0;
        modes = new ArrayList<>();
        walk(root);
        return modes.stream().mapToInt(Integer::intValue).toArray();
    }

    private void walk(TreeNode node) {
        if (node == null) return;
        walk(node.left);
        count = prev != null && prev == node.val ? count + 1 : 1;
        prev = node.val;
        if (count > best) {
            best = count;
            modes.clear();
        }
        if (count == best) modes.add(node.val);
        walk(node.right);
    }
}
```

```python
class Solution:
    def findMode(self, root):
        prev, count, best, modes = None, 0, 0, []
        def walk(node):
            nonlocal prev, count, best, modes
            if not node:
                return
            walk(node.left)
            count = count + 1 if node.val == prev else 1
            prev = node.val
            if count > best:
                best, modes = count, []
            if count == best:
                modes.append(node.val)
            walk(node.right)
        walk(root)
        return modes
```

## Mistakes to avoid

- Forgetting to clear the old answers when a larger count appears.
- Updating `prev` before comparing with it.

## Test yourself

### Q: Why does this fail on a plain binary tree?

Its inorder is not sorted, so equal values may be far apart. Use a hash map there.

### Q: Why compare `prev == node.val` and not two `Integer` objects in Java?

`==` on two `Integer` objects compares references. With one plain int, Java compares the numbers.
