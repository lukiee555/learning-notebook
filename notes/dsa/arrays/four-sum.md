---
title: 4 Sum
summary: Fix two numbers, then close in with two pointers
tags: array, two pointers, sorting
problem: DSA-03-03-12
added: 2026-12-27
updated: 2026-12-27
---

![4 Sum: Fix two numbers, then close in with two pointers](images/four-sum-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Each extra number adds one loop.
- **Remember:** use long in Java, and skip equal numbers at every level.
- **Cost:** O(n³) time, O(1) extra space besides sorting.

## Problem

Return every different set of four numbers, at four different places, that adds up to `target`.

```text
nums = [1, -2, 3, 5, 7, 9], target = 7
output = [[-2, 1, 3, 5]]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Four loops and a set | O(n⁴) | O(answers) |
| Three loops and a hash set | O(n³) | O(n) |
| Sort, two loops and two pointers | O(n³) | O(1) extra |

Steps for the best way:

1. Sort the numbers.
2. Fix i, then j. Skip equal values at both.
3. Put left after j and right at the end.
4. Move them by comparing the sum with the target.
5. On a match, save it, move both and skip equal left values.

## Dry run

i at -2 and j at 1, target 7

| Left | Right | Sum | Action |
|---|---|---|---|
| 3 | 9 | 11 | too large, right moves |
| 3 | 7 | 9 | too large, right moves |
| 3 | 5 | 7 | save [-2, 1, 3, 5] |

## Code

```java
class Solution {
    public List<List<Integer>> fourSum(int[] nums, int target) {
        Arrays.sort(nums);
        int n = nums.length;
        List<List<Integer>> out = new ArrayList<>();
        for (int i = 0; i < n - 3; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            for (int j = i + 1; j < n - 2; j++) {
                if (j > i + 1 && nums[j] == nums[j - 1]) continue;
                int left = j + 1, right = n - 1;
                while (left < right) {
                    long sum = (long) nums[i] + nums[j] + nums[left] + nums[right];
                    if (sum < target) left++;
                    else if (sum > target) right--;
                    else {
                        out.add(List.of(nums[i], nums[j], nums[left++], nums[right--]));
                        while (left < right && nums[left] == nums[left - 1]) left++;
                    }
                }
            }
        }
        return out;
    }
}
```

```python
class Solution:
    def fourSum(self, nums, target):
        nums.sort()
        n, out = len(nums), []
        for i in range(n - 3):
            if i > 0 and nums[i] == nums[i - 1]:
                continue
            for j in range(i + 1, n - 2):
                if j > i + 1 and nums[j] == nums[j - 1]:
                    continue
                left, right = j + 1, n - 1
                while left < right:
                    total = nums[i] + nums[j] + nums[left] + nums[right]
                    if total < target:
                        left += 1
                    elif total > target:
                        right -= 1
                    else:
                        out.append([nums[i], nums[j], nums[left], nums[right]])
                        left += 1
                        right -= 1
                        while left < right and nums[left] == nums[left - 1]:
                            left += 1
        return out
```

## Mistakes to avoid

- Adding four ints in Java without `long`: the sum can overflow and match by accident.
- Skipping j when j equals i + 1, which loses sets with equal numbers.

## Test yourself

### Q: Why is the check `j > i + 1` and not `j > 0`?

The first j after i may hold the same value as i. That is a new place, not a repeat.

### Q: How does this grow to k numbers?

Fix numbers with recursion until two are left, then use two pointers: O(n^(k-1)).
