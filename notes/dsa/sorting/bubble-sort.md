---
title: Bubble Sort
summary: Swap neighbours until the largest reaches the end
tags: sorting
problem: DSA-02-01-02
added: 2026-12-27
updated: 2026-12-27
---

![Bubble Sort: Swap neighbours until the largest reaches the end](images/bubble-sort-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Compare neighbours, push the larger to the right.
- **Remember:** a round without a swap means it is sorted.
- **Cost:** O(n²) time, O(n) when already sorted, O(1) space.

## Problem

Sort an array by swapping neighbours that are in the wrong order.

```text
nums = [5, 1, 4, 2]
result = [1, 2, 4, 5]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Always n - 1 rounds | O(n²) always | O(1) |
| Stop after a round without swaps | O(n) best, O(n²) worst | O(1) |

Steps for the best way:

1. Go through the unsorted part from left to right.
2. The left neighbour is larger: swap them.
3. After each round, the largest number is at its place.
4. No swap in a round: stop.

## Dry run

| Round | Swaps | Array after |
|---|---|---|
| 1 | 5-1, 5-4, 5-2 | 1 4 2 5 |
| 2 | 4-2 | 1 2 4 5 |
| 3 | none | stop |

## Code

```java
class Solution {
    public int[] bubbleSort(int[] nums) {
        for (int end = nums.length - 1; end > 0; end--) {
            boolean swapped = false;
            for (int j = 0; j < end; j++) {
                if (nums[j] > nums[j + 1]) {
                    int temp = nums[j];
                    nums[j] = nums[j + 1];
                    nums[j + 1] = temp;
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
        return nums;
    }
}
```

```python
class Solution:
    def bubbleSort(self, nums):
        for end in range(len(nums) - 1, 0, -1):
            swapped = False
            for j in range(end):
                if nums[j] > nums[j + 1]:
                    nums[j], nums[j + 1] = nums[j + 1], nums[j]
                    swapped = True
            if not swapped:
                break
        return nums
```

## Mistakes to avoid

- Swapping on `>=`: equal numbers change places and the sort is not stable any more.
- Reading one place past the end with `j + 1`.

## Test yourself

### Q: How many swaps does it make?

Exactly the number of inversions: pairs that stand in the wrong order.

### Q: Why can the inner loop get shorter each round?

The largest numbers are already at their final place at the end.
