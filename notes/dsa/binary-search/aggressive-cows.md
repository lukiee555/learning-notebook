---
title: Aggressive Cows
summary: Guess the gap and place the cows greedily
tags: binary search, search on answers, greedy
problem: DSA-05-04-01
added: 2026-12-27
updated: 2026-12-27
---

![Aggressive Cows: Guess the gap and place the cows greedily](images/aggressive-cows-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Largest answer that works.
- **Remember:** maximise the minimum means binary search on that minimum.
- **Cost:** O(n log n + n log d) time for a range d, O(1) extra space.

## Problem

Stalls stand at different places on a line. Put `k` cows into them so that the smallest distance between two cows is as large as possible. Return that distance.

```text
stalls = [0, 3, 4, 7, 10, 9], k = 4
output = 3, with cows at 0, 3, 7, 10
```

## Approach

| Way | Time | Space |
|---|---|---|
| Try gap 1, 2, 3 and so on | O(n × d) | O(1) |
| Binary search on the gap | O(n log d) | O(1) |

Steps for the best way:

1. Sort the stalls.
2. Guess a gap between 1 and last - first.
3. Put a cow in the first stall. Then take every stall that is at least one gap further.
4. k cows fit: save the gap and try a larger one.
5. They do not fit: try a smaller one.

## Dry run

| low | high | Gap | Cows placed at | Next |
|---|---|---|---|---|
| 1 | 10 | 5 | 0, 7 | 2 only: smaller |
| 1 | 4 | 2 | 0, 3, 7, 9 | fits: larger |
| 3 | 4 | 3 | 0, 3, 7, 10 | fits: larger |
| 4 | 4 | 4 | 0, 4, 9 | 3 only: answer 3 |

## Code

```java
class Solution {
    public int aggressiveCows(int[] nums, int k) {
        Arrays.sort(nums);
        int low = 1, high = nums[nums.length - 1] - nums[0], best = 0;
        while (low <= high) {
            int gap = low + (high - low) / 2;
            if (fits(nums, k, gap)) {
                best = gap;
                low = gap + 1;
            } else high = gap - 1;
        }
        return best;
    }

    private boolean fits(int[] stalls, int cows, int gap) {
        int placed = 1, last = stalls[0];
        for (int stall : stalls) {
            if (stall - last >= gap) {
                placed++;
                last = stall;
            }
        }
        return placed >= cows;
    }
}
```

```python
class Solution:
    def aggressiveCows(self, nums, k):
        nums.sort()
        def fits(gap):
            placed, last = 1, nums[0]
            for stall in nums:
                if stall - last >= gap:
                    placed += 1
                    last = stall
            return placed >= k
        low, high, best = 1, nums[-1] - nums[0], 0
        while low <= high:
            gap = (low + high) // 2
            if fits(gap):
                best, low = gap, gap + 1
            else:
                high = gap - 1
        return best
```

## Mistakes to avoid

- Forgetting to sort the stalls.
- Going to smaller gaps after a gap that fits.

## Test yourself

### Q: Why is it right to put the first cow in the first stall?

Moving a first cow further left never makes a later gap smaller, so it cannot hurt.

### Q: What is the twin question?

Minimise the maximum, as in book allocation: guess the maximum and count how many people are needed.
