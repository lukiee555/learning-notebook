---
title: Reverse Pairs
summary: Count across the two halves before merging them
tags: array, merge sort, divide and conquer
problem: DSA-03-04-04
added: 2026-12-27
updated: 2026-12-27
---

![Reverse Pairs: Count across the two halves before merging them](images/reverse-pairs-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Merge sort with a counting step.
- **Remember:** count first, then merge.
- **Cost:** O(n log n) time, O(n) space.

## Problem

Count the pairs i < j with `nums[i] > 2 × nums[j]`.

```text
nums = [6, 4, 1, 2, 7]
output = 3: (6, 1), (6, 2), (4, 1)
```

## Approach

| Way | Time | Space |
|---|---|---|
| Check every pair | O(n²) | O(1) |
| Count inside merge sort | O(n log n) | O(n) |

Steps for the best way:

1. Split the array and solve both halves.
2. Both halves are now sorted.
3. For each left number, move j on while `left > 2 × right[j]`.
4. Add how far j has come. It never moves back.
5. Merge the halves.

## Dry run

nums = [6, 4, 1, 2, 7]

| Left half | Right half | Pairs across | Total |
|---|---|---|---|
| 6 | 4 | none, 6 > 8 is false | 0 |
| 4, 6 | 1 | (4,1), (6,1) | 2 |
| 2 | 7 | none | 2 |
| 1, 4, 6 | 2, 7 | (6,2) | 3 |

## Code

```java
class Solution {
    public int reversePairs(int[] nums) {
        return sort(nums, 0, nums.length - 1);
    }

    private int sort(int[] a, int low, int high) {
        if (low >= high) return 0;
        int mid = (low + high) / 2;
        int count = sort(a, low, mid) + sort(a, mid + 1, high);
        int j = mid + 1;
        for (int i = low; i <= mid; i++) {
            while (j <= high && a[i] > 2L * a[j]) j++;
            count += j - (mid + 1);
        }
        merge(a, low, mid, high);
        return count;
    }

    private void merge(int[] a, int low, int mid, int high) {
        int[] temp = new int[high - low + 1];
        int i = low, j = mid + 1;
        for (int k = 0; k < temp.length; k++) {
            if (j > high || (i <= mid && a[i] <= a[j])) temp[k] = a[i++];
            else temp[k] = a[j++];
        }
        System.arraycopy(temp, 0, a, low, temp.length);
    }
}
```

```python
from heapq import merge


class Solution:
    def reversePairs(self, nums):
        def sort(a):
            if len(a) <= 1:
                return a, 0
            mid = len(a) // 2
            left, x = sort(a[:mid])
            right, y = sort(a[mid:])
            count, j = x + y, 0
            for value in left:
                while j < len(right) and value > 2 * right[j]:
                    j += 1
                count += j
            return list(merge(left, right)), count
        return sort(nums)[1]
```

## Mistakes to avoid

- Counting inside the merge: the condition has a factor 2, so the pointers move differently.
- `2 * nums[j]` overflows an int in Java: write `2L * nums[j]`.

## Test yourself

### Q: Why does j never move back?

The left numbers grow. Whatever was small enough for one of them is also small enough for the next.

### Q: How is counting inversions different?

The condition is just `left > right`, so you can count during the merge itself.
