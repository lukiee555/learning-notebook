---
title: Quick Sort
summary: Put one number at its final place, then sort both sides
tags: sorting, divide and conquer, recursion
problem: DSA-02-01-05
added: 2026-12-27
updated: 2026-12-27
---

![Quick Sort: Put one number at its final place, then sort both sides](images/quick-sort-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Partition around a pivot.
- **Remember:** a random pivot avoids the slow case.
- **Cost:** O(n log n) on average, O(n²) worst, O(log n) space on average.

## Problem

Sort an array in place by choosing a pivot and moving smaller numbers to its left and larger ones to its right.

```text
nums = [7, 4, 1, 5, 3]
result = [1, 3, 4, 5, 7]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Pivot always first or last | O(n²) on sorted input | O(n) worst |
| Random pivot | O(n log n) expected | O(log n) expected |

Steps for the best way:

1. Swap a random number to the end: the pivot.
2. `slot` marks where the next smaller number goes.
3. Each number below the pivot: swap it to `slot`, slot + 1.
4. Swap the pivot to `slot`. It is now at its final place.
5. Sort the left and the right side.

## Dry run

nums = [7, 1, 5, 3, 4], pivot 4 at the end

| Number | slot | Array |
|---|---|---|
| 7 | 0 | 7 1 5 3 4 |
| 1 | 1 | 1 7 5 3 4 |
| 5 | 1 | 1 7 5 3 4 |
| 3 | 2 | 1 3 5 7 4 |
| pivot to slot 2 | 2 | 1 3 4 7 5 |

## Code

```java
class Solution {
    public int[] quickSort(int[] nums) {
        sort(nums, 0, nums.length - 1);
        return nums;
    }

    private void sort(int[] a, int low, int high) {
        if (low >= high) return;
        swap(a, low + (int) (Math.random() * (high - low + 1)), high);
        int pivot = a[high], slot = low;
        for (int i = low; i < high; i++) {
            if (a[i] < pivot) swap(a, i, slot++);
        }
        swap(a, slot, high);
        sort(a, low, slot - 1);
        sort(a, slot + 1, high);
    }

    private void swap(int[] a, int x, int y) {
        int temp = a[x];
        a[x] = a[y];
        a[y] = temp;
    }
}
```

```python
from random import randint


class Solution:
    def quickSort(self, nums):
        def sort(low, high):
            if low >= high:
                return
            r = randint(low, high)
            nums[r], nums[high] = nums[high], nums[r]
            pivot, slot = nums[high], low
            for i in range(low, high):
                if nums[i] < pivot:
                    nums[i], nums[slot] = nums[slot], nums[i]
                    slot += 1
            nums[slot], nums[high] = nums[high], nums[slot]
            sort(low, slot - 1)
            sort(slot + 1, high)
        sort(0, len(nums) - 1)
        return nums
```

## Mistakes to avoid

- Including the pivot in one of the two calls, which may never end.
- A fixed first or last pivot on sorted input.
- Many equal numbers with this version: still O(n²), so use three zones.

## Test yourself

### Q: What is quickselect?

The same partition, but going on only into the side that holds the kth number: O(n) on average.

### Q: Why does Java use quick sort for int arrays but a merge sort for objects?

Equal ints look the same, so their order does not matter. For objects the sort must be stable.
