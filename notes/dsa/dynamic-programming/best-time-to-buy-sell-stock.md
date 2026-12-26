---
title: Best Time to Buy and Sell Stock
summary: Remember the cheapest day so far and test selling today
tags: dp, array, greedy
problem: DSA-17-05-01
added: 2026-12-27
updated: 2026-12-27
---

![Best Time to Buy and Sell Stock: Remember the cheapest day so far and test selling today](images/best-time-to-buy-sell-stock-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Keep the best of the past.
- **Remember:** update the profit before or after the minimum, both work.
- **Cost:** O(n) time, O(1) space.

## Problem

`prices[i]` is the price on day i. Buy once and sell once on a later day. Return the largest profit, or 0 when no profit is possible.

```text
prices = [10, 7, 5, 8, 11, 9]
output = 6: buy at 5, sell at 11
```

## Approach

| Way | Time | Space |
|---|---|---|
| Try every pair of days | O(n²) | O(1) |
| Track the lowest price so far | O(n) | O(1) |

Steps for the best way:

1. Start with the lowest = first price and profit = 0.
2. For each day, profit if sold today = price - lowest.
3. Keep the larger profit.
4. Then lower `lowest` if today is cheaper.

## Dry run

| Price | Lowest before | Sell today | Best |
|---|---|---|---|
| 7 | 10 | -3 | 0 |
| 5 | 7 | -2 | 0 |
| 8 | 5 | 3 | 3 |
| 11 | 5 | 6 | 6 |
| 9 | 5 | 4 | 6 |

## Code

```java
class Solution {
    public int stockBuySell(int[] prices) {
        int lowest = prices[0], best = 0;
        for (int price : prices) {
            best = Math.max(best, price - lowest);
            lowest = Math.min(lowest, price);
        }
        return best;
    }
}
```

```python
class Solution:
    def stockBuySell(self, prices):
        lowest, best = prices[0], 0
        for price in prices:
            best = max(best, price - lowest)
            lowest = min(lowest, price)
        return best
```

## Mistakes to avoid

- Using the overall minimum and maximum: the maximum may come first.
- Returning a negative number when prices only fall.

## Test yourself

### Q: How is this related to Kadane's algorithm?

Take the daily price changes. The best single trade is the largest sum of neighbouring changes.

### Q: What if you may trade as often as you like?

Add up every rise from one day to the next.
