---
title: Clone a Linked List with Random Pointers
summary: Put each copy right behind its original
tags: linked list, hash map
problem: DSA-08-05-06
added: 2026-12-27
updated: 2026-12-27
---

![Clone a Linked List with Random Pointers: Put each copy right behind its original](images/clone-list-random-pointer-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Weave in, link, take apart.
- **Remember:** copy.random = original.random.next.
- **Cost:** O(n) time, O(1) extra space.

## Problem

Every node has a `next` link and a `random` link to any node or null. Make a full copy with new nodes. The original list must stay as it was.

```text
values 1 -> 2 -> 3, random: 1 to 3, 2 to 1, 3 to null
output = a new list with the same values and links
```

## Approach

| Way | Time | Space |
|---|---|---|
| Map from old node to new node | O(n) | O(n) |
| Weave the copies into the list | O(n) | O(1) extra |

Steps for the best way:

1. Put a copy behind every node: 1, 1', 2, 2', 3, 3'.
2. Set each copy's random: the node behind the original's random.
3. Take the two lists apart and repair the original.

## Dry run

| Node | Original random | Copy's random |
|---|---|---|
| 1 | 3 | 3.next, which is 3' |
| 2 | 1 | 1.next, which is 1' |
| 3 | null | null |

## Code

```java
class Node {
    int val;
    Node next, random;
    Node(int val) { this.val = val; }
}

class Solution {
    public Node copyRandomList(Node head) {
        for (Node n = head; n != null; n = n.next.next) {
            Node copy = new Node(n.val);
            copy.next = n.next;
            n.next = copy;
        }
        for (Node n = head; n != null; n = n.next.next) {
            if (n.random != null) n.next.random = n.random.next;
        }
        Node dummy = new Node(0), last = dummy;
        for (Node n = head; n != null; n = n.next) {
            last.next = n.next;
            last = last.next;
            n.next = last.next;
        }
        return dummy.next;
    }
}
```

```python
class Node:
    def __init__(self, val=0, next=None, random=None):
        self.val, self.next, self.random = val, next, random

class Solution:
    def copyRandomList(self, head):
        node = head
        while node:
            node.next = Node(node.val, node.next)
            node = node.next.next
        node = head
        while node:
            if node.random:
                node.next.random = node.random.next
            node = node.next.next
        dummy = last = Node()
        node = head
        while node:
            last.next = last = node.next
            node.next = node = last.next
        return dummy.next
```

## Mistakes to avoid

- Pointing a copy to an original node.
- Setting random links and taking the lists apart in the same pass.
- Not repairing the original list.

## Test yourself

### Q: Why does `random.next` give the right copy?

After weaving, the copy of any node is always the node right behind it.

### Q: How does the map way go?

First make a new node for each old one. Then set next and random by looking both up in the map.
