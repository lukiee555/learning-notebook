---
title: Find the Minimum in a Rotated Sorted Array
summary: Compare the middle with the right end
tags: binary search, array
problem: DSA-05-02-06
added: 2026-12-27
updated: 2026-12-27
---

![Find the Minimum in a Rotated Sorted Array: Compare the middle with the right end](images/find-minimum-rotated-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Search for the drop.
- **Remember:** larger than the right end means the minimum is to the right.
- **Cost:** O(log n) time, O(1) space.

## Problem

A sorted array of different numbers was rotated. Return the smallest number.

```text
nums = [4, 5, 6, 7, 0, 1, 2, 3]
output = 0
```

## Approach

| Way | Time | Space |
|---|---|---|
| Look at every number | O(n) | O(1) |
| Binary search for the drop | O(log n) | O(1) |

Steps for the best way:

1. Loop while low < high.
2. `nums[mid] > nums[high]`: the drop is on the right, low = mid + 1.
3. Otherwise mid may be the minimum: high = mid.
4. low and high meet at the minimum.

## Dry run

| low | high | mid | Compare | Next |
|---|---|---|---|---|
| 0 | 7 | 3 | 7 > 3 | low = 4 |
| 4 | 7 | 5 | 1 < 3 | high = 5 |
| 4 | 5 | 4 | 0 < 1 | high = 4 |
| 4 | 4 | stop | value 0 | answer |

## Code

```java
class Solution {
    public int findMin(int[] nums) {
        int low = 0, high = nums.length - 1;
        while (low < high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] > nums[high]) low = mid + 1;
            else high = mid;
        }
        return nums[low];
    }
}
```

```python
class Solution:
    def findMin(self, nums):
        low, high = 0, len(nums) - 1
        while low < high:
            mid = (low + high) // 2
            if nums[mid] > nums[high]:
                low = mid + 1
            else:
                high = mid
        return nums[low]
```

## Mistakes to avoid

- `high = mid - 1`, which can throw the minimum away.
- Comparing with the left end: in an array that is not rotated this points the wrong way.

## Test yourself

### Q: What else does the final position tell you?

How many places the array was rotated to the right.

### Q: How do repeated numbers change it?

When the middle equals the right end, move high down by one. The worst case becomes O(n).
