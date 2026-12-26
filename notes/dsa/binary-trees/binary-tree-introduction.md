---
title: Binary Tree Introduction
summary: The words, the shapes and the numbers behind every tree question
tags: tree, basics
problem: DSA-13-01-01
added: 2026-12-27
updated: 2026-12-27
---

![Binary Tree Introduction: The words, the shapes and the numbers behind every tree question](images/binary-tree-introduction-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Each node has at most two children.
- **Remember:** height decides the cost, and shape decides the height.
- **Cost:** most tree work is O(n) time and O(h) stack space.

## What it is

A binary tree is a set of nodes where each node holds a value and links to at most a left child and a right child. The top node is the **root**. A node with no children is a **leaf**. Every node above a given node on its path is an **ancestor**.

```text
      4        root
     / \
    2   5      2 and 5 are children of 4
   /   / \
  3   7   6    3, 7 and 6 are leaves
```

## Shapes to know

- **Full:** every node has 0 or 2 children.
- **Complete:** all levels full, except maybe the last, which fills from the left.
- **Perfect:** every inner node has 2 children and all leaves are on one level.
- **Balanced:** at every node, the two heights differ by at most 1.
- **Degenerate:** one child each, so it is really a linked list.

## Height by shape

| Nodes in a tree | Height in nodes | Why it matters |
|---|---|---|
| Perfect, n nodes | log2(n + 1) | The shortest tree possible |
| Balanced | about log2 n | Search trees stay fast |
| Degenerate | n | Recursion can overflow the stack |

## Ways to store it

| Way | Space | Good for |
|---|---|---|
| Linked nodes | O(n) | Most questions use this |
| Array, children of i at 2i+1 and 2i+2 | O(n) if complete | Heaps use this |

## Code

```java
class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}
```

```python
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right
```

## Mistakes to avoid

- Mixing up complete and full: a full tree can have gaps on its last level.
- Counting height in edges in one place and in nodes in another.
- Using the array layout for a skewed tree, which wastes huge space.

## Test yourself

### Q: A perfect tree has height 4 in nodes. How many nodes and leaves?

2^4 - 1 = 15 nodes, and 2^3 = 8 of them are leaves.

### Q: Why does recursion on a degenerate tree fail for a large n?

The call stack grows to n frames, so it can overflow. Use a loop with your own stack, or Morris traversal.
