---
title: Implement a Min Stack
summary: Every entry remembers the smallest value below it
tags: stack, design
problem: DSA-12-04-01
added: 2026-12-27
updated: 2026-12-27
---

![Implement a Min Stack: Every entry remembers the smallest value below it](images/min-stack-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Store the minimum with each item.
- **Remember:** taking an item off brings the old minimum back.
- **Cost:** O(1) time for every call, O(n) space.

## Problem

Design a stack with push, pop, top and `getMin`, which returns the smallest value. Every call must take O(1) time.

```text
push 5, push 3, push 7
getMin gives 3, pop, pop, getMin gives 5
```

## Approach

| Way | Time | Space |
|---|---|---|
| Look through the stack for the minimum | getMin O(n) | O(1) extra |
| Second stack, or pairs | O(1) | O(n) extra |
| One stack with coded values | O(1) | O(1) extra |

Steps for the best way:

1. push: save the value and min(value, old minimum).
2. pop: remove the top item.
3. top: the value of the top item.
4. getMin: the saved minimum of the top item.

## Dry run

| Call | Stack of (value, min) | Returns |
|---|---|---|
| push 5 | (5,5) | nothing |
| push 3 | (5,5) (3,3) | nothing |
| push 7 | (5,5) (3,3) (7,3) | nothing |
| getMin | same | 3 |
| pop, pop | (5,5) | nothing |
| getMin | same | 5 |

## Code

```java
class MinStack {
    private record Item(int value, int min) {}

    private final Deque<Item> stack = new ArrayDeque<>();

    public void push(int value) {
        int min = stack.isEmpty() ? value : Math.min(value, stack.peek().min());
        stack.push(new Item(value, min));
    }

    public void pop() { stack.pop(); }

    public int top() { return stack.peek().value(); }

    public int getMin() { return stack.peek().min(); }
}
```

```python
class MinStack:
    def __init__(self):
        self.stack = []

    def push(self, value):
        low = min(value, self.stack[-1][1]) if self.stack else value
        self.stack.append((value, low))

    def pop(self):
        self.stack.pop()

    def top(self):
        return self.stack[-1][0]

    def getMin(self):
        return self.stack[-1][1]
```

## Mistakes to avoid

- One variable for the minimum: it is lost when the minimum is taken off.
- Comparing two `Integer` objects with `==` in Java when using a second stack.

## Test yourself

### Q: How does the second stack save space?

Push to it only when the new value is at most the old minimum, and pop from it only when that value leaves.

### Q: Can a queue do the same?

Yes, with a monotonic deque, or with two min stacks.
