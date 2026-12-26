---
title: Selection Sort
summary: Find the smallest and put it at the front
tags: sorting
problem: DSA-02-01-01
added: 2026-12-27
updated: 2026-12-27
---

![Selection Sort: Find the smallest and put it at the front](images/selection-sort-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Pick the smallest of what is left.
- **Remember:** at most n - 1 swaps.
- **Cost:** O(n²) time in every case, O(1) space.

## Problem

Sort an array by picking the smallest number of the unsorted part again and again.

```text
nums = [7, 4, 1, 5, 3]
result = [1, 3, 4, 5, 7]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Selection sort | O(n²) always | O(1) |

Steps for the best way:

1. The sorted part starts empty at the front.
2. Find the position of the smallest number in the rest.
3. Swap it with the first number of the rest.
4. The sorted part is one longer. Repeat.

## Dry run

| Round | Smallest of the rest | Array after |
|---|---|---|
| 1 | 1 | 1 4 7 5 3 |
| 2 | 3 | 1 3 7 5 4 |
| 3 | 4 | 1 3 4 5 7 |
| 4 | 5 | 1 3 4 5 7 |

## Code

```java
class Solution {
    public int[] selectionSort(int[] nums) {
        for (int i = 0; i < nums.length - 1; i++) {
            int smallest = i;
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[j] < nums[smallest]) smallest = j;
            }
            int temp = nums[i];
            nums[i] = nums[smallest];
            nums[smallest] = temp;
        }
        return nums;
    }
}
```

```python
class Solution:
    def selectionSort(self, nums):
        for i in range(len(nums) - 1):
            smallest = min(range(i, len(nums)), key=nums.__getitem__)
            nums[i], nums[smallest] = nums[smallest], nums[i]
        return nums
```

## Mistakes to avoid

- Swapping inside the inner loop at every smaller number.
- Calling it stable: a long swap can jump over an equal number.

## Test yourself

### Q: When is selection sort a fair choice?

When writing is expensive, because it swaps at most n - 1 times.

### Q: Does it get faster on sorted input?

No. It always looks at the whole rest to find the smallest.
