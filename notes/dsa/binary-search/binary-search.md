---
title: Search X in a Sorted Array
summary: Look at the middle and throw half away
tags: binary search, array
problem: DSA-05-01-01
added: 2026-12-27
updated: 2026-12-27
---

![Search X in a Sorted Array: Look at the middle and throw half away](images/binary-search-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Halve the range each time.
- **Remember:** loop while low <= high, and always move past mid.
- **Cost:** O(log n) time, O(1) space.

## Problem

Return the position of `target` in a sorted array of different numbers, or -1 when it is not there.

```text
nums = [-1, 0, 3, 5, 9, 12], target = 9
output = 4
```

## Approach

| Way | Time | Space |
|---|---|---|
| Look at every number | O(n) | O(1) |
| Binary search | O(log n) | O(1) |

Steps for the best way:

1. `low` is the first place, `high` the last.
2. `mid` is the middle of the two.
3. Equal: return mid.
4. `nums[mid]` is too small: low = mid + 1.
5. Too large: high = mid - 1.
6. The range is empty: return -1.

## Dry run

| low | high | mid | Value | Next |
|---|---|---|---|---|
| 0 | 5 | 2 | 3 | too small, low = 3 |
| 3 | 5 | 4 | 9 | found at 4 |

## Code

```java
class Solution {
    public int search(int[] nums, int target) {
        int low = 0, high = nums.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }
}
```

```python
class Solution:
    def search(self, nums, target):
        low, high = 0, len(nums) - 1
        while low <= high:
            mid = (low + high) // 2
            if nums[mid] == target:
                return mid
            if nums[mid] < target:
                low = mid + 1
            else:
                high = mid - 1
        return -1
```

## Mistakes to avoid

- `low = mid` instead of `mid + 1`, which can loop forever.
- `(low + high) / 2` in Java can overflow for very large ranges.
- `low < high` with this version misses a range of one number.

## Test yourself

### Q: What do `low` and `high` point at when the target is missing?

`low` is the first larger number, so it is also the place to insert the target. `high` is one before it.

### Q: When does binary search work without a sorted array?

When a yes or no question changes its answer only once, such as "is this speed enough?".
