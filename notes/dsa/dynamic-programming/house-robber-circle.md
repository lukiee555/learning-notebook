---
title: House Robber on a Circle
summary: First and last are neighbours, so solve two straight streets
tags: dp, 1d
problem: DSA-17-02-05
added: 2026-12-27
updated: 2026-12-27
---

![House Robber on a Circle: First and last are neighbours, so solve two straight streets](images/house-robber-circle-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Take it or skip it.
- **Remember:** leave out the first house, then leave out the last, keep the better.
- **Cost:** O(n) time, O(1) space.

## Problem

Houses stand in a circle and each holds some money. You cannot take from two houses next to each other, and the first and last are neighbours. Return the largest total.

```text
money = [2, 1, 4, 9]
output = 10, from the houses with 1 and 9
```

## Approach

| Way | Time | Space |
|---|---|---|
| Try every set of houses | O(2ⁿ) | O(n) |
| Two passes of the straight version | O(n) | O(1) |

Steps for the best way:

1. One house: return its money.
2. Solve the street without the last house.
3. Solve the street without the first house.
4. In a street: best = max(skip it, take it + best up to two before).
5. Return the larger of the two results.

## Dry run

money = [2, 1, 4, 9]

| Street | House | Take | Skip | Best |
|---|---|---|---|---|
| 2, 1, 4 | 2 | 2 | 0 | 2 |
|  | 1 | 1 | 2 | 2 |
|  | 4 | 2 + 4 | 2 | 6 |
| 1, 4, 9 | 1 | 1 | 0 | 1 |
|  | 4 | 4 | 1 | 4 |
|  | 9 | 1 + 9 | 4 | 10 |

## Code

```java
class Solution {
    public int houseRobber(int[] money) {
        int n = money.length;
        if (n == 1) return money[0];
        return Math.max(street(money, 0, n - 2), street(money, 1, n - 1));
    }

    private int street(int[] money, int from, int to) {
        int twoBack = 0, oneBack = 0;
        for (int i = from; i <= to; i++) {
            int best = Math.max(oneBack, twoBack + money[i]);
            twoBack = oneBack;
            oneBack = best;
        }
        return oneBack;
    }
}
```

```python
class Solution:
    def houseRobber(self, money):
        def street(houses):
            two_back = one_back = 0
            for m in houses:
                two_back, one_back = one_back, max(one_back, two_back + m)
            return one_back
        if len(money) == 1:
            return money[0]
        return max(street(money[:-1]), street(money[1:]))
```

## Mistakes to avoid

- Solving once and removing the first or last house afterwards.
- Forgetting the case with one house.

## Test yourself

### Q: Why do two passes cover every legal choice?

The first and last can never both be taken, so every legal set leaves out at least one of them.

### Q: What is the rule in the straight street called?

Take or skip: `max(skip, take + best up to two before)`. The same idea gives the maximum sum of non-adjacent elements.
