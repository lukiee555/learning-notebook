---
title: Sliding Window Maximum
summary: Keep only numbers that can still become the maximum
tags: deque, sliding window, monotonic queue
problem: DSA-12-04-02
added: 2026-12-27
updated: 2026-12-27
---

![Sliding Window Maximum: Keep only numbers that can still become the maximum](images/sliding-window-maximum-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Decreasing deque of positions.
- **Remember:** the front is always the maximum.
- **Cost:** O(n) time, O(k) space.

## Problem

A window of size `k` moves over the array one step at a time. Return the largest number of each window.

```text
arr = [4, 0, -1, 3, 5, 3, 6, 8], k = 3
output = [4, 3, 5, 5, 6, 8]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Look at every window | O(n × k) | O(1) extra |
| Heap with old items removed later | O(n log n) | O(n) |
| Monotonic deque | O(n) | O(k) |

Steps for the best way:

1. The deque holds positions whose values go down.
2. Remove the front when it left the window.
3. Remove values from the back that are not larger than the new one.
4. Add the new position at the back.
5. From the first full window on, the front is the answer.

## Dry run

arr = [4, 0, -1, 3, 5], k = 3

| New | Deque values | Answer |
|---|---|---|
| 4 | 4 | none yet |
| 0 | 4, 0 | none yet |
| -1 | 4, 0, -1 | 4 |
| 3 | 3, because 4 left | 3 |
| 5 | 5 | 5 |

## Code

```java
class Solution {
    public int[] maxSlidingWindow(int[] arr, int k) {
        int[] out = new int[arr.length - k + 1];
        Deque<Integer> deque = new ArrayDeque<>();
        for (int i = 0; i < arr.length; i++) {
            if (!deque.isEmpty() && deque.peekFirst() == i - k) deque.pollFirst();
            while (!deque.isEmpty() && arr[deque.peekLast()] <= arr[i]) deque.pollLast();
            deque.addLast(i);
            if (i >= k - 1) out[i - k + 1] = arr[deque.peekFirst()];
        }
        return out;
    }
}
```

```python
from collections import deque


class Solution:
    def maxSlidingWindow(self, arr, k):
        out, queue = [], deque()
        for i, value in enumerate(arr):
            if queue and queue[0] == i - k:
                queue.popleft()
            while queue and arr[queue[-1]] <= value:
                queue.pop()
            queue.append(i)
            if i >= k - 1:
                out.append(arr[queue[0]])
        return out
```

## Mistakes to avoid

- Storing values: you cannot tell when they leave the window.
- Looking only at the front and never cleaning the back.

## Test yourself

### Q: Why may smaller numbers at the back be removed?

The new number is larger and stays in the window longer, so they can never be the maximum again.

### Q: How do you get the minimum of each window?

Turn the comparison around: remove values from the back that are not smaller.
