---
title: Check If a Linked List Is a Palindrome
summary: Reverse the second half and compare
tags: linked list, two pointers
problem: DSA-08-04-04
added: 2026-12-27
updated: 2026-12-27
---

![Check If a Linked List Is a Palindrome: Reverse the second half and compare](images/palindrome-linked-list-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Find the middle, reverse, compare.
- **Remember:** put the list back the way it was.
- **Cost:** O(n) time, O(1) space.

## Problem

Return whether a linked list reads the same from both ends.

```text
head = 3 -> 7 -> 5 -> 7 -> 3
output = true
```

## Approach

| Way | Time | Space |
|---|---|---|
| Copy into an array, compare both ends | O(n) | O(n) |
| Reverse the second half | O(n) | O(1) |

Steps for the best way:

1. Slow moves by 1 and fast by 2. When fast ends, slow is at the middle.
2. Reverse the list from slow on.
3. Compare the first half with the reversed half.
4. Reverse the second half again to repair the list.

## Dry run

1 -> 2 -> 2 -> 1

| Step | State |
|---|---|
| Middle | slow at the second 2 |
| Reverse from there | 1 -> 2 |
| Compare | 1 = 1, 2 = 2 |
| Result | true |

## Code

```java
class Solution {
    public boolean isPalindrome(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode back = reverse(slow);
        boolean same = true;
        for (ListNode a = head, b = back; b != null; a = a.next, b = b.next) {
            if (a.val != b.val) same = false;
        }
        reverse(back);
        return same;
    }

    private ListNode reverse(ListNode node) {
        ListNode before = null;
        while (node != null) {
            ListNode next = node.next;
            node.next = before;
            before = node;
            node = next;
        }
        return before;
    }
}
```

```python
class Solution:
    def isPalindrome(self, head):
        def reverse(node):
            before = None
            while node:
                node.next, before, node = before, node, node.next
            return before
        slow = fast = head
        while fast and fast.next:
            slow, fast = slow.next, fast.next.next
        back = reverse(slow)
        a, b, same = head, back, True
        while b:
            if a.val != b.val:
                same = False
            a, b = a.next, b.next
        reverse(back)
        return same
```

## Mistakes to avoid

- Comparing until the first half ends: compare until the reversed half ends.
- Leaving the list changed for whoever uses it next.

## Test yourself

### Q: Why does an odd length need no special case?

The middle node belongs to the reversed half and meets itself in the comparison.

### Q: When is the array copy the better answer?

When the list must never be changed, even for a moment, for example with several threads.
