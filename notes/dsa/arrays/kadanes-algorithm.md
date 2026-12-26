---
title: Kadane's Algorithm
summary: Drop the running sum as soon as it turns negative
tags: array, dp
problem: DSA-03-03-14
added: 2026-12-27
updated: 2026-12-27
---

![Kadane's Algorithm: Drop the running sum as soon as it turns negative](images/kadanes-algorithm-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Extend it or start again.
- **Remember:** a negative start can only make the rest smaller.
- **Cost:** O(n) time, O(1) space.

## Problem

Return the largest sum of a run of neighbouring numbers. The run holds at least one number.

```text
nums = [2, 3, 5, -2, 7, -4]
output = 15, from [2, 3, 5, -2, 7]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Every start and end | O(n²) | O(1) |
| Kadane | O(n) | O(1) |

Steps for the best way:

1. Start `best` very small and `sum` at 0.
2. Add the number to `sum`.
3. Update `best` with `sum`.
4. If `sum` is below 0, set it back to 0.
5. To print the run, save the start when `sum` restarts, and both ends when `best` changes.

## Dry run

nums = [-2, 4, -1, 3, -6]

| Number | Sum | Best | Then |
|---|---|---|---|
| -2 | -2 | -2 | reset to 0 |
| 4 | 4 | 4 | keep |
| -1 | 3 | 4 | keep |
| 3 | 6 | 6 | keep |
| -6 | 0 | 6 | keep |

## Code

```java
class Solution {
    public int maxSubArray(int[] nums) {
        int best = Integer.MIN_VALUE, sum = 0;
        for (int number : nums) {
            sum += number;
            best = Math.max(best, sum);
            if (sum < 0) sum = 0;
        }
        return best;
    }
}
```

```python
class Solution:
    def maxSubArray(self, nums):
        best, total = float("-inf"), 0
        for number in nums:
            total += number
            best = max(best, total)
            if total < 0:
                total = 0
        return best
```

## Which numbers form the best run?

```java
class LargestRun {
    public int[] find(int[] nums) {
        int best = Integer.MIN_VALUE, sum = 0, start = 0, from = 0, to = 0;
        for (int i = 0; i < nums.length; i++) {
            if (sum == 0) start = i;            // a new run begins here
            sum += nums[i];
            if (sum > best) { best = sum; from = start; to = i; }
            if (sum < 0) sum = 0;
        }
        return Arrays.copyOfRange(nums, from, to + 1);
    }
}
```

```python
best, total, start, part = float("-inf"), 0, 0, (0, 0)
for i, number in enumerate(nums):
    if total == 0:
        start = i  # a new run begins here
    total += number
    if total > best:
        best, part = total, (start, i)
    if total < 0:
        total = 0
return nums[part[0]:part[1] + 1]
```

## Mistakes to avoid

- Starting `best` at 0: with only negative numbers the answer would be wrong.
- Resetting the sum before updating `best`.

## Test yourself

### Q: Say it as DP.

best ending here = max(number, best ending one before + number). The answer is the largest of these.

### Q: How do you find the smallest sum?

The same loop with min, and reset when the sum is above 0. You need it for an array that forms a circle.
