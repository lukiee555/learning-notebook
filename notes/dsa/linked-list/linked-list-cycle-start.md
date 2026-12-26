---
title: Find the Starting Point of a Loop
summary: After the meeting, walk again from the head
tags: linked list, two pointers
problem: DSA-08-04-07
added: 2026-12-27
updated: 2026-12-27
---

![Find the Starting Point of a Loop: After the meeting, walk again from the head](images/linked-list-cycle-start-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Floyd's slow and fast pointers.
- **Remember:** from the head and from the meeting point it is equally far.
- **Cost:** O(n) time, O(1) space.

## Problem

Return the node where the loop of a linked list begins, or null when there is no loop.

```text
1 -> 2 -> 3 -> 4 -> 5, and 5 points back to 3
output = the node 3
```

## Approach

| Way | Time | Space |
|---|---|---|
| Save visited nodes in a set | O(n) | O(n) |
| Slow and fast pointers | O(n) | O(1) |

Steps for the best way:

1. Slow moves by 1, fast by 2.
2. Fast reaches the end: there is no loop.
3. They meet: put slow back at the head.
4. Now both move by 1. They meet at the start of the loop.

## Dry run

| Step | Slow | Fast |
|---|---|---|
| 1 | 2 | 3 |
| 2 | 3 | 5 |
| 3 | 4 | 4, they meet |
| slow to the head | 1 | 4 |
| 4 | 2 | 5 |
| 5 | 3 | 3, the start |

## Code

```java
class Solution {
    public ListNode findStartingPoint(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow != fast) continue;
            slow = head;
            while (slow != fast) {
                slow = slow.next;
                fast = fast.next;
            }
            return slow;
        }
        return null;
    }
}
```

```python
class Solution:
    def findStartingPoint(self, head):
        slow = fast = head
        while fast and fast.next:
            slow, fast = slow.next, fast.next.next
            if slow is fast:
                slow = head
                while slow is not fast:
                    slow, fast = slow.next, fast.next
                return slow
        return None
```

## Mistakes to avoid

- Comparing before the first move: both start at the head, so they look equal.
- Returning the meeting point: it is usually not the start.

## Test yourself

### Q: Why is it equally far?

Say the head is L steps from the start, and they meet d steps into the loop of length C. Fast walked twice as far, so L + d is a multiple of C. L more steps from the meeting point end at the start.

### Q: How do you find the length of the loop?

Leave one pointer at the meeting point and count the steps until the other comes back.
