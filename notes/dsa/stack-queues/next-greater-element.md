---
title: Next Greater Element
summary: Keep only numbers that can still be an answer
tags: stack, monotonic stack
problem: DSA-12-03-01
added: 2026-12-27
updated: 2026-12-27
---

![Next Greater Element: Keep only numbers that can still be an answer](images/next-greater-element-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Decreasing stack from the right.
- **Remember:** remove everything that is not larger, the top is the answer.
- **Cost:** O(n) time, O(n) space.

## Problem

For each number, find the first larger number to its right. Write -1 when there is none.

```text
arr = [6, 0, 8, 1, 3]
output = [8, 8, -1, 3, -1]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Scan to the right for each number | O(n²) | O(1) extra |
| Monotonic stack | O(n) | O(n) |

Steps for the best way:

1. Go from right to left with an empty stack.
2. Remove numbers from the top that are not larger than this one.
3. The top is the answer, or -1 when the stack is empty.
4. Push this number.

## Dry run

| Number | Stack after removing | Answer |
|---|---|---|
| 3 | empty | -1 |
| 1 | 3 | 3 |
| 8 | empty, 1 and 3 removed | -1 |
| 0 | 8 | 8 |
| 6 | 8, 0 removed | 8 |

## Code

```java
class Solution {
    public int[] nextLargerElement(int[] arr) {
        int[] out = new int[arr.length];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = arr.length - 1; i >= 0; i--) {
            while (!stack.isEmpty() && stack.peek() <= arr[i]) stack.pop();
            out[i] = stack.isEmpty() ? -1 : stack.peek();
            stack.push(arr[i]);
        }
        return out;
    }
}
```

```python
class Solution:
    def nextLargerElement(self, arr):
        out, stack = [-1] * len(arr), []
        for i in range(len(arr) - 1, -1, -1):
            while stack and stack[-1] <= arr[i]:
                stack.pop()
            if stack:
                out[i] = stack[-1]
            stack.append(arr[i])
        return out
```

## Mistakes to avoid

- Keeping equal numbers on the stack when the answer must be strictly larger.
- Looking for the largest number to the right instead of the first larger one.

## Test yourself

### Q: Why may smaller numbers be thrown away for good?

For anything further left, the current number is closer and larger, so it always hides them.

### Q: Why is it O(n) with a loop inside?

Each number is pushed once and removed at most once.
