---
title: Frog Jump with K Distances
summary: The same frog, now with up to k choices
tags: dp, 1d
problem: DSA-17-02-03
added: 2026-12-27
updated: 2026-12-27
---

![Frog Jump with K Distances: The same frog, now with up to k choices](images/frog-jump-k-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** One state, a loop over the choices.
- **Remember:** check that i - j is not below 0.
- **Cost:** O(n × k) time, O(n) space.

## Problem

Now the frog can jump 1 to `k` stones ahead. A jump still costs the height difference. Return the smallest total cost to reach the last stone.

```text
heights = [10, 5, 20, 0, 15], k = 2
output = 15, by the stones 0, 2, 4: 10 + 5
```

## Approach

| Way | Time | Space |
|---|---|---|
| Try every path | O(kⁿ) | O(n) |
| Table with an inner loop over k | O(n × k) | O(n) |

Steps for the best way:

1. State: the lowest cost to reach stone i.
2. For j from 1 to k, look at stone i - j if it exists.
3. Its cost + the height difference is one choice.
4. Keep the smallest choice.

## Dry run

| Stone | Choices, k = 2 | Cost |
|---|---|---|
| 1 | 0 + 5 | 5 |
| 2 | 5 + 15, 0 + 10 | 10 |
| 3 | 10 + 20, 5 + 5 | 10 |
| 4 | 10 + 15, 10 + 5 | 15 |

## Code

```java
class Solution {
    public int frogJump(int[] heights, int k) {
        int[] cost = new int[heights.length];
        for (int i = 1; i < heights.length; i++) {
            cost[i] = Integer.MAX_VALUE;
            for (int j = 1; j <= k && i - j >= 0; j++) {
                cost[i] = Math.min(cost[i], cost[i - j] + Math.abs(heights[i] - heights[i - j]));
            }
        }
        return cost[heights.length - 1];
    }
}
```

```python
class Solution:
    def frogJump(self, heights, k):
        cost = [0] * len(heights)
        for i in range(1, len(heights)):
            cost[i] = min(cost[j] + abs(heights[i] - heights[j])
                          for j in range(max(0, i - k), i))
        return cost[-1]
```

## Mistakes to avoid

- Comparing with stone i - 1 inside the loop instead of i - j.
- Stopping the inner loop one stone early, so stone 0 is never used.

## Test yourself

### Q: Can the space go below O(n)?

Only the last k costs matter, so O(k) is enough with a small rolling window.

### Q: What is the best cost when k is at least n - 1?

The direct jump from first to last: no path can cost less than the height difference between them.
