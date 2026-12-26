---
title: 3 Sum
summary: Sort, fix one number, close in with two pointers
tags: array, two pointers, sorting
problem: DSA-03-03-11
added: 2026-12-27
updated: 2026-12-27
---

![3 Sum: Sort, fix one number, close in with two pointers](images/three-sum-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** One loop plus two pointers.
- **Remember:** skip equal numbers at all three places.
- **Cost:** O(n²) time, O(1) extra space besides sorting.

## Problem

Return every different set of three numbers, at three different places, that adds up to 0.

```text
nums = [2, -2, 0, 3, -3, 5]
output = [[-3, -2, 5], [-3, 0, 3], [-2, 0, 2]]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Three loops and a set | O(n³) | O(answers) |
| Two loops and a hash set | O(n²) | O(n) |
| Sort and two pointers | O(n²) | O(1) extra |

Steps for the best way:

1. Sort the numbers.
2. Fix `nums[i]`. Skip it if it equals the one before.
3. Left starts at i + 1, right at the end.
4. Sum below 0: left + 1. Above 0: right - 1.
5. Sum is 0: save it, move both, then skip equal left values.

## Dry run

Fixed -3 in [-3, -2, 0, 2, 3, 5]

| Left | Right | Sum | Action |
|---|---|---|---|
| -2 | 5 | 0 | save, move both |
| 0 | 3 | 0 | save, move both |
| 2 | 2 | pointers meet | next fixed number |

## Code

```java
class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> out = new ArrayList<>();
        for (int i = 0; i < nums.length - 2 && nums[i] <= 0; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int left = i + 1, right = nums.length - 1;
            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];
                if (sum < 0) left++;
                else if (sum > 0) right--;
                else {
                    out.add(List.of(nums[i], nums[left++], nums[right--]));
                    while (left < right && nums[left] == nums[left - 1]) left++;
                }
            }
        }
        return out;
    }
}
```

```python
class Solution:
    def threeSum(self, nums):
        nums.sort()
        out = []
        for i in range(len(nums) - 2):
            if nums[i] > 0:
                break
            if i > 0 and nums[i] == nums[i - 1]:
                continue
            left, right = i + 1, len(nums) - 1
            while left < right:
                total = nums[i] + nums[left] + nums[right]
                if total < 0:
                    left += 1
                elif total > 0:
                    right -= 1
                else:
                    out.append([nums[i], nums[left], nums[right]])
                    left += 1
                    right -= 1
                    while left < right and nums[left] == nums[left - 1]:
                        left += 1
        return out
```

## Mistakes to avoid

- Comparing with `nums[i + 1]` to skip repeats: that loses [-1, -1, 2].
- Skipping repeats only for the fixed number.

## Test yourself

### Q: Why can the loop stop when the fixed number is above 0?

The array is sorted, so all three numbers would be positive.

### Q: Why is it enough to skip repeats on the left pointer?

With the fixed and left values set, the right value is decided. A new left value always gives a new set.
