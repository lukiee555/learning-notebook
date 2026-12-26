---
title: Two Sum
summary: Remember what you have seen and ask for what is missing
tags: array, hash map, two pointers
problem: DSA-03-03-10
added: 2026-12-27
updated: 2026-12-27
---

![Two Sum: Remember what you have seen and ask for what is missing](images/two-sum-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** One pass with a hash map.
- **Remember:** look first, store after.
- **Cost:** O(n) time on average, O(n) space.

## Problem

Return the positions of two different numbers that add up to `target`, smaller position first. There is exactly one answer.

```text
nums = [1, 6, 2, 10, 3], target = 7
output = [0, 1], because 1 + 6 = 7
```

## Approach

| Way | Time | Space |
|---|---|---|
| Every pair | O(n²) | O(1) |
| Sort with positions, two pointers | O(n log n) | O(n) |
| Hash map | O(n) average | O(n) |

Steps for the best way:

1. Keep a map from number to position.
2. The missing number is `target - number`.
3. In the map: return its position and this one.
4. Not there: store this number and go on.

## Dry run

nums = [3, 2, 4], target = 6

| Number | Missing | Map before | Result |
|---|---|---|---|
| 3 | 3 | empty | store 3 |
| 2 | 4 | 3 | store 2 |
| 4 | 2 | 3, 2 | [1, 2] |

## Code

```java
class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            Integer other = seen.get(target - nums[i]);
            if (other != null) return new int[] {other, i};
            seen.put(nums[i], i);
        }
        return new int[] {-1, -1};
    }
}
```

```python
class Solution:
    def twoSum(self, nums, target):
        seen = {}
        for i, number in enumerate(nums):
            if target - number in seen:
                return [seen[target - number], i]
            seen[number] = i
        return [-1, -1]
```

## When the array is sorted

The hash map is not needed. Start with one pointer at each end. The sum is too small: move the left one. Too large: move the right one. This takes O(n) time and O(1) space.

```java
class SortedTwoSum {
    public int[] twoSum(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left < right) {
            int sum = nums[left] + nums[right];
            if (sum == target) return new int[] {left, right};
            if (sum < target) left++;
            else right--;
        }
        return new int[] {-1, -1};
    }
}
```

```python
left, right = 0, len(nums) - 1
while left < right:
    total = nums[left] + nums[right]
    if total == target:
        return [left, right]
    if total < target:
        left += 1
    else:
        right -= 1
```

## Mistakes to avoid

- Storing before looking, so a number pairs with itself.
- Sorting and then returning the new positions.

## Test yourself

### Q: Why does the hash map way handle [3, 3] with target 6?

At the second 3, the map already holds the first one, so it finds a different position.

### Q: Why is it safe to move the left pointer when the sum is too small?

The left number with the largest number left is still too small, so it cannot be part of any answer.
