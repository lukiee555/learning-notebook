---
title: Sort a Linked List of 0s, 1s and 2s
summary: Hang every node on one of three small lists
tags: linked list, sorting
problem: DSA-08-03-03
added: 2026-12-27
updated: 2026-12-27
---

![Sort a Linked List of 0s, 1s and 2s: Hang every node on one of three small lists](images/sort-linked-list-012-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Three lists with dummy heads.
- **Remember:** join 0s to 1s to 2s, and end the last list with null.
- **Cost:** O(n) time, O(1) space.

## Problem

Sort a linked list that holds only 0, 1 and 2, by changing links and not values.

```text
head = 1 -> 0 -> 2 -> 0 -> 1
result = 0 -> 0 -> 1 -> 1 -> 2
```

## Approach

| Way | Time | Space |
|---|---|---|
| Count the values and write them again | O(n), 2 passes | O(1) |
| Three lists | O(n), 1 pass | O(1) |

Steps for the best way:

1. Make three dummy heads, one for each value.
2. Hang each node at the end of its list.
3. Join: end of 0s to the 1s, or to the 2s if there are no 1s.
4. Join: end of 1s to the 2s. End the 2s with null.
5. Return the node after the first dummy.

## Dry run

| Node | 0s | 1s | 2s |
|---|---|---|---|
| 1 | empty | 1 | empty |
| 0 | 0 | 1 | empty |
| 2 | 0 | 1 | 2 |
| 0 | 0, 0 | 1 | 2 |
| 1 | 0, 0 | 1, 1 | 2 |

## Code

```java
class Solution {
    public ListNode sortList(ListNode head) {
        ListNode[] first = new ListNode[3], last = new ListNode[3];
        for (int i = 0; i < 3; i++) first[i] = last[i] = new ListNode(0);
        for (ListNode node = head; node != null; node = node.next) {
            last[node.val].next = node;
            last[node.val] = node;
        }
        last[2].next = null;
        last[1].next = first[2].next;
        last[0].next = first[1].next;
        return first[0].next;
    }
}
```

```python
class Solution:
    def sortList(self, head):
        first = [ListNode(), ListNode(), ListNode()]
        last = first[:]
        node = head
        while node:
            last[node.val].next = node
            last[node.val] = node
            node = node.next
        last[2].next = None
        last[1].next = first[2].next
        last[0].next = first[1].next
        return first[0].next
```

## Mistakes to avoid

- Not ending the list of 2s with null, which can make a loop.
- Joining 0s to an empty list of 1s and losing the 2s.

## Test yourself

### Q: Why does joining from the back handle a missing value?

1s are joined to the 2s first. With no 1s, the dummy of the 1s then points straight to the 2s, and the 0s take that link.

### Q: Why change links at all?

Real nodes may carry more data than the number, so copying values is not always possible.
