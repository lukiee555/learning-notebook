---
title: Sort an Array of 0s, 1s and 2s
summary: Three zones that grow in one pass
tags: array, two pointers, partition
problem: DSA-03-03-13
added: 2026-12-27
updated: 2026-12-27
---

![Sort an Array of 0s, 1s and 2s: Three zones that grow in one pass](images/sort-colors-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Dutch national flag.
- **Remember:** after swapping with high, look at the same place again.
- **Cost:** O(n) time, O(1) space.

## Problem

Sort an array that holds only 0, 1 and 2, in place and without a library sort.

```text
nums = [1, 0, 2, 1, 0]
result = [0, 0, 1, 1, 2]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Count each value, then refill | O(n), 2 passes | O(1) |
| Three pointers | O(n), 1 pass | O(1) |

Steps for the best way:

1. `low` and `mid` start at 0, `high` at the end.
2. At mid a **0**: swap with low, move low and mid.
3. At mid a **1**: move mid.
4. At mid a **2**: swap with high, move only high.
5. Stop when mid passes high.

## Dry run

| Array | low | mid | high | Action |
|---|---|---|---|---|
| 1 0 2 1 0 | 0 | 0 | 4 | 1: mid moves |
| 1 0 2 1 0 | 0 | 1 | 4 | 0: swap with low |
| 0 1 2 1 0 | 1 | 2 | 4 | 2: swap with high |
| 0 1 0 1 2 | 1 | 2 | 3 | 0: swap with low |
| 0 0 1 1 2 | 2 | 3 | 3 | 1: mid moves, done |

## Code

```java
class Solution {
    public void sortZeroOneTwo(int[] nums) {
        int low = 0, mid = 0, high = nums.length - 1;
        while (mid <= high) {
            if (nums[mid] == 0) swap(nums, low++, mid++);
            else if (nums[mid] == 1) mid++;
            else swap(nums, mid, high--);
        }
    }

    private void swap(int[] nums, int a, int b) {
        int temp = nums[a];
        nums[a] = nums[b];
        nums[b] = temp;
    }
}
```

```python
class Solution:
    def sortZeroOneTwo(self, nums):
        low, mid, high = 0, 0, len(nums) - 1
        while mid <= high:
            if nums[mid] == 0:
                nums[low], nums[mid] = nums[mid], nums[low]
                low += 1
                mid += 1
            elif nums[mid] == 1:
                mid += 1
            else:
                nums[mid], nums[high] = nums[high], nums[mid]
                high -= 1
```

## Mistakes to avoid

- Moving mid after a swap with high: the new value was not checked yet.
- Stopping at `mid < high`, which leaves the last value unchecked.

## Test yourself

### Q: Why may mid move after a swap with low?

The value that comes from low is a 1, or the same place, because mid has already passed that zone.

### Q: Where is this used in sorting?

Quick sort with three zones: smaller, equal and larger than the pivot. It helps with many equal values.
