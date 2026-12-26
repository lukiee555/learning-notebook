---
title: Next Permutation
summary: Make the smallest change, as far right as possible
tags: array, permutations
problem: DSA-03-03-15
added: 2026-12-27
updated: 2026-12-27
---

![Next Permutation: Make the smallest change, as far right as possible](images/next-permutation-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Pivot, swap, reverse.
- **Remember:** the part after the pivot always goes down.
- **Cost:** O(n) time, O(1) space.

## Problem

Change the array into the next larger order of its numbers, in place. If it is already the largest order, change it to the smallest.

```text
nums = [2, 1, 5, 4, 3, 0, 0]
result = [2, 3, 0, 0, 1, 4, 5]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Make all orders, find the next one | O(n × n!) | O(n × n!) |
| Pivot, swap, reverse | O(n) | O(1) |

Steps for the best way:

1. From the right, find the first `nums[i] < nums[i + 1]`. That is the pivot.
2. No pivot: reverse the whole array. Done.
3. From the right, find the first number larger than the pivot.
4. Swap the two.
5. Reverse everything after the pivot's place.

## Dry run

| Step | Array |
|---|---|
| Start | 2 1 5 4 3 0 0 |
| Pivot is 1 | 0, 0, 3, 4, 5 grow from the right |
| Swap 1 and 3 | 2 3 5 4 1 0 0 |
| Reverse the end | 2 3 0 0 1 4 5 |

## Code

```java
class Solution {
    public void nextPermutation(int[] nums) {
        int pivot = nums.length - 2;
        while (pivot >= 0 && nums[pivot] >= nums[pivot + 1]) pivot--;
        if (pivot >= 0) {
            int other = nums.length - 1;
            while (nums[other] <= nums[pivot]) other--;
            swap(nums, pivot, other);
        }
        for (int a = pivot + 1, b = nums.length - 1; a < b; a++, b--) swap(nums, a, b);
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
    def nextPermutation(self, nums):
        pivot = len(nums) - 2
        while pivot >= 0 and nums[pivot] >= nums[pivot + 1]:
            pivot -= 1
        if pivot >= 0:
            other = len(nums) - 1
            while nums[other] <= nums[pivot]:
                other -= 1
            nums[pivot], nums[other] = nums[other], nums[pivot]
        nums[pivot + 1:] = reversed(nums[pivot + 1:])
```

## Mistakes to avoid

- Using `>` instead of `>=` when looking for the pivot, which fails with equal numbers.
- Sorting the end instead of reversing it: correct, but slower.

## Test yourself

### Q: Why is reversing enough at the end?

The end goes down from left to right, also after the swap. Reversed, it goes up, which is its smallest order.

### Q: How do you find the previous permutation?

Turn every comparison around: find the first drop from the right, swap with the largest smaller number, reverse the end.
