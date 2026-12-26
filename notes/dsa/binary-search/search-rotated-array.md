---
title: Search in a Rotated Sorted Array
summary: One half is always sorted, so ask that half
tags: binary search, array
problem: DSA-05-02-04
added: 2026-12-27
updated: 2026-12-27
---

![Search in a Rotated Sorted Array: One half is always sorted, so ask that half](images/search-rotated-array-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Find the sorted half first.
- **Remember:** check whether the target lies inside the sorted half.
- **Cost:** O(log n) time, O(1) space.

## Problem

A sorted array of different numbers was turned at some place, such as [4, 5, 6, 7, 0, 1, 2]. Return the position of `target`, or -1.

```text
nums = [4, 5, 6, 7, 0, 1, 2], target = 0
output = 4
```

## Approach

| Way | Time | Space |
|---|---|---|
| Look at every number | O(n) | O(1) |
| One binary search | O(log n) | O(1) |

Steps for the best way:

1. The middle is the target: return it.
2. `nums[low] <= nums[mid]`: the left half is sorted.
3. Target between low and mid? Go left. Otherwise go right.
4. Or else the right half is sorted.
5. Target between mid and high? Go right. Otherwise go left.

## Dry run

| low | high | mid | Sorted half | Next |
|---|---|---|---|---|
| 0 | 6 | 3, value 7 | left: 4 to 7 | 0 is not inside, go right |
| 4 | 6 | 5, value 1 | left: 0 to 1 | 0 is inside, go left |
| 4 | 4 | 4, value 0 | found | return 4 |

## Code

```java
class Solution {
    public int search(int[] nums, int target) {
        int low = 0, high = nums.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;
            if (nums[low] <= nums[mid]) {
                if (nums[low] <= target && target < nums[mid]) high = mid - 1;
                else low = mid + 1;
            } else {
                if (nums[mid] < target && target <= nums[high]) low = mid + 1;
                else high = mid - 1;
            }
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
            if nums[low] <= nums[mid]:
                if nums[low] <= target < nums[mid]:
                    high = mid - 1
                else:
                    low = mid + 1
            elif nums[mid] < target <= nums[high]:
                low = mid + 1
            else:
                high = mid - 1
        return -1
```

## Mistakes to avoid

- `nums[low] < nums[mid]` without the equal sign: it fails when low and mid are the same place.
- Comparing the target only with the middle, as in a normal search.

## Test yourself

### Q: Why is one half always sorted?

There is only one drop in the array. It lies in one half, so the other half has none.

### Q: What is the other way to solve it?

Find the smallest number first, then do a normal binary search in the right part.
