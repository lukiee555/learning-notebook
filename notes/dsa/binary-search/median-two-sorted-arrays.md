---
title: Median of Two Sorted Arrays
summary: Cut both arrays so that the left parts hold half of everything
tags: binary search, array
problem: DSA-05-04-04
added: 2026-12-27
updated: 2026-12-27
---

![Median of Two Sorted Arrays: Cut both arrays so that the left parts hold half of everything](images/median-two-sorted-arrays-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Binary search on the cut in the shorter array.
- **Remember:** every left value must be at most every right value.
- **Cost:** O(log(min(m, n))) time, O(1) space.

## Problem

Return the median of all numbers in two sorted arrays. With an even count, the median is the average of the two middle numbers.

```text
arr1 = [2, 4, 6], arr2 = [1, 3, 5]
output = 3.5, the average of 3 and 4
```

## Approach

| Way | Time | Space |
|---|---|---|
| Merge everything | O(m + n) | O(m + n) |
| Walk like a merge and stop in the middle | O(m + n) | O(1) |
| Binary search on the cut | O(log(min(m, n))) | O(1) |

Steps for the best way:

1. Take the shorter array as A. Guess how many of its numbers go left: `i`.
2. B gives the rest: `j = half - i`.
3. Compare across the cut: A left <= B right, and B left <= A right.
4. A left is too large: i must go down. Otherwise i must go up.
5. Good cut: use the largest left and the smallest right.

## Dry run

A = [7, 8, 9], B = [1, 2, 3, 4], half = 4

| i | j | A left, A right | B left, B right | Result |
|---|---|---|---|---|
| 1 | 3 | 7, 8 | 3, 4 | 7 > 4, i goes down |
| 0 | 4 | none, 7 | 4, none | good cut, median 4 |

## Code

```java
class Solution {
    public double median(int[] a, int[] b) {
        if (a.length > b.length) return median(b, a);
        int m = a.length, n = b.length, half = (m + n + 1) / 2;
        int low = 0, high = m;
        while (true) {
            int i = (low + high) / 2, j = half - i;
            int aLeft = i == 0 ? Integer.MIN_VALUE : a[i - 1];
            int aRight = i == m ? Integer.MAX_VALUE : a[i];
            int bLeft = j == 0 ? Integer.MIN_VALUE : b[j - 1];
            int bRight = j == n ? Integer.MAX_VALUE : b[j];
            if (aLeft > bRight) high = i - 1;
            else if (bLeft > aRight) low = i + 1;
            else {
                int left = Math.max(aLeft, bLeft);
                if ((m + n) % 2 == 1) return left;
                return (left + (double) Math.min(aRight, bRight)) / 2;
            }
        }
    }
}
```

```python
class Solution:
    def median(self, a, b):
        if len(a) > len(b):
            a, b = b, a
        m, n, inf = len(a), len(b), float("inf")
        half, low, high = (m + n + 1) // 2, 0, m
        while True:
            i = (low + high) // 2
            j = half - i
            a_left, a_right = a[i - 1] if i else -inf, a[i] if i < m else inf
            b_left, b_right = b[j - 1] if j else -inf, b[j] if j < n else inf
            if a_left > b_right:
                high = i - 1
            elif b_left > a_right:
                low = i + 1
            else:
                left = max(a_left, b_left)
                return float(left) if (m + n) % 2 else (left + min(a_right, b_right)) / 2
```

## Mistakes to avoid

- Searching in the longer array: `j` can then leave the array.
- Missing the cuts at the very start or end: use minus and plus infinity there.
- Whole number division for the average.

## Test yourself

### Q: Why search only in one array?

The left part must hold exactly half of all numbers, so the cut in A decides the cut in B.

### Q: What is a good first answer in an interview?

Walk both arrays like a merge until the middle: O(m + n) time and O(1) space. Then improve it.
