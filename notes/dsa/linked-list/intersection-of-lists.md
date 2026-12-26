---
title: Intersection Point of Two Linked Lists
summary: Walk both lists, then switch: both paths are equally long
tags: linked list, two pointers
problem: DSA-08-04-05
added: 2026-12-27
updated: 2026-12-27
---

![Intersection Point of Two Linked Lists: Walk both lists, then switch: both paths are equally long](images/intersection-of-lists-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Equal total distance.
- **Remember:** at the end of one list, continue with the head of the other.
- **Cost:** O(n + m) time, O(1) space.

## Problem

Two linked lists may join and share the rest of their nodes, like a Y. Return the first shared node, or null.

```text
list A = 1 -> 2 -> 4 -> 5, list B = 3 -> 4 -> 5
4 and 5 are the same nodes: output = the node 4
```

## Approach

| Way | Time | Space |
|---|---|---|
| Save the nodes of A in a set | O(n + m) | O(n) |
| Skip the difference in length, walk together | O(n + m) | O(1) |
| Switch heads | O(n + m) | O(1) |

Steps for the best way:

1. One pointer starts at each head.
2. Both move by one node at a time.
3. A pointer that reaches null starts again at the other head.
4. They meet at the first shared node, or both at null.

## Dry run

A = 1, 2, 4, 5 and B = 3, 4, 5

| Step | Pointer a | Pointer b |
|---|---|---|
| 0 | 1 | 3 |
| 1 | 2 | 4 |
| 2 | 4 | 5 |
| 3 | 5 | null |
| 4 | null | 1 |
| 5 | 3 | 2 |
| 6 | 4 | 4, same node |

## Code

```java
class Solution {
    public ListNode getIntersectionNode(ListNode headA, ListNode headB) {
        ListNode a = headA, b = headB;
        while (a != b) {
            a = a == null ? headB : a.next;
            b = b == null ? headA : b.next;
        }
        return a;
    }
}
```

```python
class Solution:
    def getIntersectionNode(self, headA, headB):
        a, b = headA, headB
        while a is not b:
            a = a.next if a else headB
            b = b.next if b else headA
        return a
```

## Mistakes to avoid

- Comparing values: equal numbers can be in different nodes.
- Switching at the last node instead of at null: without a shared part it never ends.

## Test yourself

### Q: Why do they meet?

Both walk (own part of A) + (own part of B) + (shared part), so they reach the shared part at the same step.

### Q: What if there is no shared node?

After n + m steps both are null at the same time, and the loop stops.
