---
title: Search in a Rotated Array with Duplicates
summary: When both ends equal the middle, step in from both sides
tags: binary search, array
problem: DSA-05-02-05
added: 2026-12-27
updated: 2026-12-27
---

![Search in a Rotated Array with Duplicates: When both ends equal the middle, step in from both sides](images/search-rotated-array-2-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** The same search plus one extra case.
- **Remember:** low, mid and high are equal: no half can be ruled out.
- **Cost:** O(log n) usually, O(n) in the worst case, O(1) space.

## Problem

The rotated sorted array may now hold repeated numbers. Return whether `target` is in it.

```text
nums = [7, 8, 1, 2, 3, 3, 3, 4, 5, 6], target = 3
output = true
```

## Approach

| Way | Time | Space |
|---|---|---|
| Look at every number | O(n) | O(1) |
| Binary search that shrinks on a tie | O(log n), worst O(n) | O(1) |

Steps for the best way:

1. The middle is the target: return true.
2. low, mid and high hold the same value: low + 1 and high - 1.
3. Otherwise find the sorted half, as before.
4. Go to the half that can hold the target.

## Dry run

nums = [3, 1, 3, 3, 3], target = 1

| low | high | mid | Action |
|---|---|---|---|
| 0 | 4 | 2, value 3 | all equal 3: shrink both ends |
| 1 | 3 | 2, value 3 | right half sorted, 1 is not in it: go left |
| 1 | 1 | 1, value 1 | found |

## Code

```java
class Solution {
    public boolean searchInARotatedSortedArrayII(int[] nums, int target) {
        int low = 0, high = nums.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return true;
            if (nums[low] == nums[mid] && nums[mid] == nums[high]) {
                low++;
                high--;
            } else if (nums[low] <= nums[mid]) {
                if (nums[low] <= target && target < nums[mid]) high = mid - 1;
                else low = mid + 1;
            } else {
                if (nums[mid] < target && target <= nums[high]) low = mid + 1;
                else high = mid - 1;
            }
        }
        return false;
    }
}
```

```python
class Solution:
    def searchInARotatedSortedArrayII(self, nums, target):
        low, high = 0, len(nums) - 1
        while low <= high:
            mid = (low + high) // 2
            if nums[mid] == target:
                return True
            if nums[low] == nums[mid] == nums[high]:
                low += 1
                high -= 1
            elif nums[low] <= nums[mid]:
                if nums[low] <= target < nums[mid]:
                    high = mid - 1
                else:
                    low = mid + 1
            elif nums[mid] < target <= nums[high]:
                low = mid + 1
            else:
                high = mid - 1
        return False
```

## Mistakes to avoid

- Leaving out the tie case, so the wrong half is thrown away.
- Promising O(log n) in an interview: say when it becomes O(n).

## Test yourself

### Q: Which input is the worst case?

All numbers equal, or all equal except one. Each step then removes only two numbers.

### Q: Why is it safe to move both ends in on a tie?

Both hold the same value as the middle, and the middle is not the target.
