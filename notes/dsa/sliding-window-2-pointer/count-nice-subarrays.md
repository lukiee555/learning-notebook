---
title: Count Nice Subarrays
summary: Exactly k is at most k minus at most k - 1
tags: array, sliding window, counting
problem: DSA-11-04-03
added: 2026-12-27
updated: 2026-12-27
---

![Count Nice Subarrays: Exactly k is at most k minus at most k - 1](images/count-nice-subarrays-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Count windows by subtraction.
- **Remember:** odd counts as 1, even counts as 0.
- **Cost:** O(n) time, O(1) space.

## Problem

Count the runs of neighbouring numbers that hold exactly `k` odd numbers.

```text
nums = [1, 1, 2, 1, 1], k = 3
output = 2
```

## Approach

| Way | Time | Space |
|---|---|---|
| Every run | O(n²) | O(1) |
| Prefix counts in a map | O(n) | O(n) |
| Two "at most" counts | O(n) | O(1) |

Steps for the best way:

1. Write `atMost(k)`: count runs with at most k odd numbers.
2. Grow on the right. Too many odd numbers: shrink on the left.
3. Every start from left to right is valid: add `right - left + 1`.
4. Answer = atMost(k) - atMost(k - 1).

## Dry run

nums = [1, 1, 2, 1, 1]

| Right | At most 3 adds | At most 2 adds |
|---|---|---|
| 0 | 1 | 1 |
| 1 | 2 | 2 |
| 2 | 3 | 3 |
| 3 | 4 | 3 |
| 4 | 4 | 3 |
| Total | 14 | 12 |

## Code

```java
class Solution {
    public int numberOfOddSubarrays(int[] nums, int k) {
        return atMost(nums, k) - atMost(nums, k - 1);
    }

    private int atMost(int[] nums, int k) {
        if (k < 0) return 0;
        int left = 0, odd = 0, count = 0;
        for (int right = 0; right < nums.length; right++) {
            odd += nums[right] & 1;
            while (odd > k) odd -= nums[left++] & 1;
            count += right - left + 1;
        }
        return count;
    }
}
```

```python
class Solution:
    def numberOfOddSubarrays(self, nums, k):
        def at_most(k):
            if k < 0:
                return 0
            left = odd = count = 0
            for right, number in enumerate(nums):
                odd += number & 1
                while odd > k:
                    odd -= nums[left] & 1
                    left += 1
                count += right - left + 1
            return count
        return at_most(k) - at_most(k - 1)
```

## Mistakes to avoid

- One window for "exactly k": even numbers at the edges give many answers that it misses.
- Forgetting k = 0, which calls atMost(-1).

## Test yourself

### Q: Why add `right - left + 1`?

That is the number of runs that end at `right` and start anywhere from `left` on. All of them are valid.

### Q: Which other questions use the same trick?

Binary subarrays with a sum, and subarrays with k different integers.
