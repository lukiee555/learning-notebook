---
title: Largest Rectangle in a Histogram
summary: Each bar grows left and right until a lower bar stops it
tags: stack, monotonic stack
problem: DSA-12-04-04
added: 2026-12-27
updated: 2026-12-27
---

![Largest Rectangle in a Histogram: Each bar grows left and right until a lower bar stops it](images/largest-rectangle-histogram-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Increasing stack of positions.
- **Remember:** a bar is finished when a lower one arrives.
- **Cost:** O(n) time, O(n) space.

## Problem

Each number is the height of a bar of width 1. Return the area of the largest rectangle that fits inside the bars.

```text
heights = [2, 1, 5, 6, 2, 3]
output = 10, from the bars 5 and 6
```

## Approach

| Way | Time | Space |
|---|---|---|
| Every pair of ends | O(n²) | O(1) |
| Two passes: next lower bar on the left and right | O(n) | O(n) |
| One pass with a stack | O(n) | O(n) |

Steps for the best way:

1. The stack holds positions with rising heights.
2. A lower bar arrives: take the top off. Its right limit is here.
3. Its left limit is the new top of the stack.
4. Area = height × (right limit - left limit - 1).
5. At the end, act as if a bar of height 0 arrives.

## Dry run

| Arrives | Taken off | Width | Area |
|---|---|---|---|
| 1 at 1 | height 2 | 1 | 2 |
| 2 at 4 | height 6 | 1 | 6 |
| 2 at 4 | height 5 | 2 | 10 |
| end | height 3 | 1 | 3 |
| end | height 2 | 4 | 8 |
| end | height 1 | 6 | 6 |

## Code

```java
class Solution {
    public int largestRectangleArea(int[] heights) {
        int n = heights.length, best = 0;
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i <= n; i++) {
            int now = i == n ? 0 : heights[i];
            while (!stack.isEmpty() && heights[stack.peek()] >= now) {
                int height = heights[stack.pop()];
                int left = stack.isEmpty() ? -1 : stack.peek();
                best = Math.max(best, height * (i - left - 1));
            }
            stack.push(i);
        }
        return best;
    }
}
```

```python
class Solution:
    def largestRectangleArea(self, heights):
        best, stack = 0, []
        for i, now in enumerate(heights + [0]):
            while stack and heights[stack[-1]] >= now:
                height = heights[stack.pop()]
                left = stack[-1] if stack else -1
                best = max(best, height * (i - left - 1))
            stack.append(i)
        return best
```

## Mistakes to avoid

- Forgetting the bars that are still on the stack at the end.
- Using the popped bar's own position as the left limit: it may reach further left.

## Test yourself

### Q: With equal heights, is the area of the first one taken off wrong?

It may be too small, but the last equal bar gets the full width, so the best answer is still found.

### Q: How does this solve the largest rectangle of 1s in a matrix?

Build heights row by row, reset to 0 at every 0, and run this for each row.
