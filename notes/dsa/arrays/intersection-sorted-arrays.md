---
title: Intersection of Two Sorted Arrays
summary: Move the smaller side, keep the matches
tags: array, two pointers
problem: DSA-03-02-05
added: 2026-12-27
updated: 2026-12-27
---

![Intersection of Two Sorted Arrays: Move the smaller side, keep the matches](images/intersection-sorted-arrays-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Two pointers, act on equal.
- **Remember:** on a match, move both pointers.
- **Cost:** O(n + m) time, O(1) extra space.

## Problem

Return the values that appear in both sorted arrays, in sorted order. A value appears as many times as it does in both.

```text
nums1 = [1, 2, 2, 3, 3, 3], nums2 = [2, 3, 3, 4, 5, 7]
output = [2, 3, 3]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Count one array in a map, use up the counts | O(n + m) | O(n) |
| Two pointers | O(n + m) | O(1) extra |

Steps for the best way:

1. Point at the start of both arrays.
2. The smaller value cannot match: move past it.
3. Equal: save it and move both pointers.
4. Stop when one array ends.

## Dry run

| nums1 | nums2 | Action |
|---|---|---|
| 1 | 2 | move in nums1 |
| 2 | 2 | save 2, move both |
| 2 | 3 | move in nums1 |
| 3 | 3 | save 3, move both |
| 3 | 3 | save 3, move both |
| 3 | 4 | move, nums1 ends |

## Code

```java
class Solution {
    public int[] intersectionArray(int[] nums1, int[] nums2) {
        List<Integer> out = new ArrayList<>();
        int i = 0, j = 0;
        while (i < nums1.length && j < nums2.length) {
            if (nums1[i] < nums2[j]) i++;
            else if (nums1[i] > nums2[j]) j++;
            else {
                out.add(nums1[i]);
                i++;
                j++;
            }
        }
        return out.stream().mapToInt(Integer::intValue).toArray();
    }
}
```

```python
class Solution:
    def intersectionArray(self, nums1, nums2):
        out, i, j = [], 0, 0
        while i < len(nums1) and j < len(nums2):
            if nums1[i] < nums2[j]:
                i += 1
            elif nums1[i] > nums2[j]:
                j += 1
            else:
                out.append(nums1[i])
                i += 1
                j += 1
        return out
```

## Mistakes to avoid

- Moving only one pointer on a match, which counts a value twice.
- Going on after one array has ended: nothing can match any more.

## Test yourself

### Q: Why can the smaller value be dropped at once?

Everything left in the other array is at least as large as its current value, so the smaller one has no partner.

### Q: One array is tiny and the other is huge. What is faster?

Binary search for each small value in the huge array: O(n log m).
