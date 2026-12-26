---
title: Frog Jump
summary: Cheapest way to the last stone, one or two stones at a time
tags: dp, 1d
problem: DSA-17-02-02
added: 2026-12-27
updated: 2026-12-27
---

![Frog Jump: Cheapest way to the last stone, one or two stones at a time](images/frog-jump-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Best cost: take the cheaper choice.
- **Remember:** greedy fails, because a cheap jump now can cost more later.
- **Cost:** O(n) time, O(1) space.

## Problem

A frog on stone 0 can jump one or two stones ahead. A jump costs the difference in height. Return the smallest total cost to reach the last stone.

```text
heights = [2, 1, 3, 5, 4]
output = 2, by the stones 0, 2, 4: |3 - 2| + |4 - 3|
```

## Approach

| Way | Time | Space |
|---|---|---|
| Try every path | O(2ⁿ) | O(n) |
| Table | O(n) | O(n) |
| Keep the last two costs | O(n) | O(1) |

Steps for the best way:

1. State: the lowest cost to reach stone i.
2. From i - 1: its cost + the height difference.
3. From i - 2: its cost + the height difference.
4. Keep the smaller one. Stone 0 costs 0.

## Dry run

| Stone | From one back | From two back | Cost |
|---|---|---|---|
| 1 | 0 + 1 | none | 1 |
| 2 | 1 + 2 | 0 + 1 | 1 |
| 3 | 1 + 2 | 1 + 4 | 3 |
| 4 | 3 + 1 | 1 + 1 | 2 |

## Code

```java
class Solution {
    public int frogJump(int[] heights) {
        int twoBack = 0, oneBack = 0;
        for (int i = 1; i < heights.length; i++) {
            int cost = oneBack + Math.abs(heights[i] - heights[i - 1]);
            if (i > 1) cost = Math.min(cost, twoBack + Math.abs(heights[i] - heights[i - 2]));
            twoBack = oneBack;
            oneBack = cost;
        }
        return oneBack;
    }
}
```

```python
class Solution:
    def frogJump(self, heights):
        two_back = one_back = 0
        for i in range(1, len(heights)):
            cost = one_back + abs(heights[i] - heights[i - 1])
            if i > 1:
                cost = min(cost, two_back + abs(heights[i] - heights[i - 2]))
            two_back, one_back = one_back, cost
        return one_back
```

## Mistakes to avoid

- Always taking the cheaper next jump.
- Allowing a two-stone jump to stone 1.

## Test yourself

### Q: Show that greedy fails on [30, 10, 60, 10, 60, 50].

Greedy goes 0 to 1 for 20, then 1 to 3 for 0, then 3 to 5 for 40, so 60 in total. The best is 0, 2, 4, 5: 30 + 0 + 10 = 40.

### Q: How do you also return the path?

Save for each stone which one it came from, then walk back from the last stone.
