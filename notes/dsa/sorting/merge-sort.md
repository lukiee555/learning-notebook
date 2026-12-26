---
title: Merge Sort
summary: Split in half, sort both, merge
tags: sorting, divide and conquer, recursion
problem: DSA-02-01-04
added: 2026-12-27
updated: 2026-12-27
---

![Merge Sort: Split in half, sort both, merge](images/merge-sort-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Divide, solve, merge.
- **Remember:** on a tie take from the left, that keeps it stable.
- **Cost:** O(n log n) time in every case, O(n) space.

## Problem

Sort an array by sorting its two halves and merging them into one.

```text
nums = [7, 4, 1, 5, 3]
result = [1, 3, 4, 5, 7]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Merge sort | O(n log n) always | O(n) |

Steps for the best way:

1. Zero or one number: already sorted.
2. Sort the left half, then the right half.
3. Compare the first numbers of both halves and take the smaller.
4. One half is empty: take the rest of the other.

## Dry run

| Left | Right | Merged |
|---|---|---|
| 7 | 4 | 4, 7 |
| 4, 7 | 1 | 1, 4, 7 |
| 5 | 3 | 3, 5 |
| 1, 4, 7 | 3, 5 | 1, 3, 4, 5, 7 |

## Code

```java
class Solution {
    public int[] mergeSort(int[] nums) {
        sort(nums, new int[nums.length], 0, nums.length - 1);
        return nums;
    }

    private void sort(int[] a, int[] temp, int low, int high) {
        if (low >= high) return;
        int mid = low + (high - low) / 2;
        sort(a, temp, low, mid);
        sort(a, temp, mid + 1, high);
        int i = low, j = mid + 1;
        for (int k = low; k <= high; k++) {
            if (j > high || (i <= mid && a[i] <= a[j])) temp[k] = a[i++];
            else temp[k] = a[j++];
        }
        System.arraycopy(temp, low, a, low, high - low + 1);
    }
}
```

```python
class Solution:
    def mergeSort(self, nums):
        if len(nums) <= 1:
            return nums
        mid = len(nums) // 2
        left, right = self.mergeSort(nums[:mid]), self.mergeSort(nums[mid:])
        out, i, j = [], 0, 0
        while i < len(left) and j < len(right):
            if left[i] <= right[j]:
                out.append(left[i])
                i += 1
            else:
                out.append(right[j])
                j += 1
        return out + left[i:] + right[j:]
```

## Mistakes to avoid

- `<` instead of `<=` in the merge: the sort is then not stable.
- Making a new temporary array in every call in Java.

## Test yourself

### Q: Where does log n come from?

The array can be halved log n times, and each level merges all n numbers once.

### Q: Why is it the usual choice for linked lists?

Merging only changes links, so it needs no extra array.
