---
title: Insertion Sort
summary: Slide each number back to its place, like cards in a hand
tags: sorting
problem: DSA-02-01-03
added: 2026-12-27
updated: 2026-12-27
---

![Insertion Sort: Slide each number back to its place, like cards in a hand](images/insertion-sort-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Grow a sorted part from the left.
- **Remember:** very fast when the array is almost sorted.
- **Cost:** O(n²) time, O(n) when almost sorted, O(1) space.

## Problem

Sort an array by taking the next number and putting it at the right place in the sorted part.

```text
nums = [7, 4, 1, 5, 3]
result = [1, 3, 4, 5, 7]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Insertion sort | O(n) best, O(n²) worst | O(1) |

Steps for the best way:

1. The first number is a sorted part of one.
2. Take the next number out.
3. Move larger numbers one place to the right.
4. Put the number into the gap.

## Dry run

| Next | Moves right | Array after |
|---|---|---|
| 4 | 7 | 4 7 1 5 3 |
| 1 | 7, 4 | 1 4 7 5 3 |
| 5 | 7 | 1 4 5 7 3 |
| 3 | 7, 5, 4 | 1 3 4 5 7 |

## Code

```java
class Solution {
    public int[] insertionSort(int[] nums) {
        for (int i = 1; i < nums.length; i++) {
            int value = nums[i], j = i - 1;
            while (j >= 0 && nums[j] > value) {
                nums[j + 1] = nums[j];
                j--;
            }
            nums[j + 1] = value;
        }
        return nums;
    }
}
```

```python
class Solution:
    def insertionSort(self, nums):
        for i in range(1, len(nums)):
            value, j = nums[i], i - 1
            while j >= 0 and nums[j] > value:
                nums[j + 1] = nums[j]
                j -= 1
            nums[j + 1] = value
        return nums
```

## Mistakes to avoid

- Checking `nums[j]` before `j >= 0`.
- Moving on `>=`, which breaks the order of equal numbers.

## Test yourself

### Q: Why do fast library sorts use it inside?

On short pieces it beats the clever ones, because it has almost no extra work.

### Q: Does binary search make it O(n log n)?

No. Finding the place gets faster, but moving the numbers still takes O(n).
