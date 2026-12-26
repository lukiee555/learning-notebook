---
title: Flatten a Linked List
summary: Merge the columns like sorted lists
tags: linked list, merge, recursion
problem: DSA-08-05-04
added: 2026-12-27
updated: 2026-12-27
---

![Flatten a Linked List: Merge the columns like sorted lists](images/flatten-linked-list-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Merge two sorted lists again and again.
- **Remember:** only child links are used in the result.
- **Cost:** O(N log n) time for N nodes in n columns, O(log n) space.

## Problem

Every node has a `next` node to the right and a `child` node below. Each column is sorted from top to bottom. Turn everything into one sorted column that uses only `child` links.

```text
columns: 3 | 2 -> 10 | 1 -> 7 -> 11 -> 12 | 4 -> 9
output = 1 -> 2 -> 3 -> 4 -> 7 -> 9 -> 10 -> 11 -> 12
```

## Approach

| Way | Time | Space |
|---|---|---|
| Collect all values, sort, build a new list | O(N log N) | O(N) |
| Merge columns one by one from the right | O(N × n) | O(n) |
| Merge halves, like merge sort | O(N log n) | O(log n) |

Steps for the best way:

1. Split the columns into a left and a right half.
2. Flatten both halves with recursion.
3. Merge the two sorted columns by their child links.
4. Set every `next` link to null.

## Dry run

| Merge | Result |
|---|---|
| 3 and 2, 10 | 2, 3, 10 |
| 1, 7, 11, 12 and 4, 9 | 1, 4, 7, 9, 11, 12 |
| both results | 1, 2, 3, 4, 7, 9, 10, 11, 12 |

## Code

```java
class Node {
    int val;
    Node next, child;
    Node(int val) { this.val = val; }
}

class Solution {
    public Node flattenLinkedList(Node head) {
        if (head == null || head.next == null) return head;
        Node slow = head, fast = head.next;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        Node right = slow.next;
        slow.next = null;
        return merge(flattenLinkedList(head), flattenLinkedList(right));
    }

    private Node merge(Node a, Node b) {
        Node dummy = new Node(0), last = dummy;
        while (a != null && b != null) {
            if (a.val <= b.val) { last.child = a; a = a.child; }
            else { last.child = b; b = b.child; }
            last = last.child;
            last.next = null;
        }
        last.child = a != null ? a : b;
        dummy.child.next = null;
        return dummy.child;
    }
}
```

```python
from heapq import merge


class Node:
    def __init__(self, val=0, next=None, child=None):
        self.val, self.next, self.child = val, next, child

class Solution:
    def flattenLinkedList(self, head):
        if not head or not head.next:
            return head
        slow, fast = head, head.next
        while fast and fast.next:
            slow, fast = slow.next, fast.next.next
        right, slow.next = slow.next, None
        return self.merge(self.flattenLinkedList(head), self.flattenLinkedList(right))

    def merge(self, a, b):
        dummy = last = Node()
        while a and b:
            if a.val <= b.val:
                last.child, a = a, a.child
            else:
                last.child, b = b, b.child
            last = last.child
            last.next = None
        last.child = a or b
        return dummy.child
```

## Mistakes to avoid

- Leaving old `next` links in the result.
- Merging along `next` instead of `child`.

## Test yourself

### Q: Why merge halves instead of one column after another?

One by one, the long result is walked again for every column. In halves, each node takes part in only log n merges.

### Q: Which other question is this?

Merge k sorted lists: every column is one sorted list.
