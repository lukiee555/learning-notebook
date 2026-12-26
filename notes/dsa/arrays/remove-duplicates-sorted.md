---
title: Remove Duplicates from a Sorted Array
summary: Keep one of each value at the front
tags: array, two pointers
problem: DSA-03-02-02
added: 2026-12-27
updated: 2026-12-27
---

![Remove Duplicates from a Sorted Array: Keep one of each value at the front](images/remove-duplicates-sorted-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Write only when the value is new.
- **Remember:** sorted means equal values are neighbours.
- **Cost:** O(n) time, O(1) space.

## Problem

Remove repeated values from a sorted array in place, so each value appears once at the front. Return how many different values there are. What lies after them does not matter.

```text
nums = [0, 0, 3, 3, 5, 6]
returns 4, and nums starts with [0, 3, 5, 6]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Put the values in a set, then write them back | O(n) | O(n) |
| Two pointers | O(n) | O(1) |

Steps for the best way:

1. Empty array: return 0.
2. The first value stays, so `last = 0`.
3. Read on from the second value.
4. Different from `nums[last]`: write it at `last + 1`.
5. Return `last + 1`.

## Dry run

| Read | nums[last] | Action |
|---|---|---|
| 0 | 0 | same, skip |
| 3 | 0 | write at 1 |
| 3 | 3 | same, skip |
| 5 | 3 | write at 2 |
| 6 | 5 | write at 3 |

## Code

```java
class Solution {
    public int removeDuplicates(int[] nums) {
        if (nums.length == 0) return 0;
        int last = 0;
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] != nums[last]) nums[++last] = nums[i];
        }
        return last + 1;
    }
}
```

```python
class Solution:
    def removeDuplicates(self, nums):
        if not nums:
            return 0
        last = 0
        for number in nums[1:]:
            if number != nums[last]:
                last += 1
                nums[last] = number
        return last + 1
```

## Mistakes to avoid

- Returning `last` instead of `last + 1`.
- Using this on an unsorted array.

## Test yourself

### Q: How do you allow each value twice?

Compare with the value two places back in the kept part: write when it is different.

### Q: What is always true about places 0 to `last`?

They hold the different values seen so far, each once, in sorted order.
