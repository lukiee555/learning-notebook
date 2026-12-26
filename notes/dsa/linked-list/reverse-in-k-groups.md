---
title: Reverse a Linked List in Groups of K
summary: Check for k nodes, reverse them, link both sides again
tags: linked list
problem: DSA-08-05-01
added: 2026-12-27
updated: 2026-12-27
---

![Reverse a Linked List in Groups of K: Check for k nodes, reverse them, link both sides again](images/reverse-in-k-groups-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Work group by group with a dummy head.
- **Remember:** look ahead first, a short last group stays as it is.
- **Cost:** O(n) time, O(1) space.

## Problem

Reverse every group of `k` nodes. If fewer than k nodes are left at the end, leave them as they are.

```text
head = 1 -> 2 -> 3 -> 4 -> 5, k = 2
result = 2 -> 1 -> 4 -> 3 -> 5
```

## Approach

| Way | Time | Space |
|---|---|---|
| Put k nodes on a stack | O(n) | O(k) |
| Recursion for the rest of the list | O(n) | O(n / k) |
| Loop with links | O(n) | O(1) |

Steps for the best way:

1. `before` is the node in front of the group. Start with a dummy.
2. Walk k nodes ahead. Not enough: done.
3. Reverse the k nodes. The first one now points to the rest.
4. Link `before` to the new first node.
5. The old first node is the new `before`.

## Dry run

1 -> 2 -> 3 -> 4 -> 5, k = 2

| Group | List after | before is at |
|---|---|---|
| 1, 2 | 2 1 3 4 5 | 1 |
| 3, 4 | 2 1 4 3 5 | 3 |
| 5 | too short | done |

## Code

```java
class Solution {
    public ListNode reverseKGroup(ListNode head, int k) {
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode before = dummy;
        while (true) {
            ListNode end = before;
            for (int i = 0; i < k && end != null; i++) end = end.next;
            if (end == null) return dummy.next;
            ListNode first = before.next, after = end.next;
            ListNode done = after, node = first;
            while (node != after) {
                ListNode next = node.next;
                node.next = done;
                done = node;
                node = next;
            }
            before.next = end;
            before = first;
        }
    }
}
```

```python
class Solution:
    def reverseKGroup(self, head, k):
        dummy = ListNode(0, head)
        before = dummy
        while True:
            end = before
            for _ in range(k):
                end = end.next
                if not end:
                    return dummy.next
            first, after = before.next, end.next
            done, node = after, first
            while node is not after:
                node.next, done, node = done, node, node.next
            before.next = end
            before = first
```

## Mistakes to avoid

- Reversing first and finding out later that the group was too short.
- Losing the link to the rest of the list.

## Test yourself

### Q: Why is it O(n) when each node is visited twice?

Once to look ahead and once to reverse: 2n steps are still O(n).

### Q: How do you also reverse the short last group?

Leave out the look-ahead and reverse until the nodes run out.
