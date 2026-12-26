---
title: Union of Two Sorted Arrays
summary: Merge both and skip what you just added
tags: array, two pointers, merge
problem: DSA-03-02-04
added: 2026-12-27
updated: 2026-12-27
---

![Union of Two Sorted Arrays: Merge both and skip what you just added](images/union-sorted-arrays-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Two pointers, take the smaller.
- **Remember:** compare with the last value you added.
- **Cost:** O(n + m) time, O(1) extra space.

## Problem

Return all different values that appear in at least one of two sorted arrays, in sorted order.

```text
nums1 = [1, 2, 3, 4, 5], nums2 = [1, 2, 7]
output = [1, 2, 3, 4, 5, 7]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Put both into a sorted set | O((n+m) log(n+m)) | O(n + m) |
| Merge with two pointers | O(n + m) | O(1) extra |

Steps for the best way:

1. Point at the start of both arrays.
2. Take the smaller value and move that pointer.
3. Add it only if it differs from the last added value.
4. When one array ends, go on with the other.

## Dry run

| From nums1 | From nums2 | Taken | Added? |
|---|---|---|---|
| 1 | 1 | 1 | yes |
| 2 | 1 | 1 | no, same as last |
| 2 | 2 | 2 | yes |
| 3 | 2 | 2 | no, same as last |
| 3, 4, 5 | 7 | 3, 4, 5 | yes |
| end | 7 | 7 | yes |

## Code

```java
class Solution {
    public int[] unionArray(int[] nums1, int[] nums2) {
        List<Integer> out = new ArrayList<>();
        int i = 0, j = 0;
        while (i < nums1.length || j < nums2.length) {
            int next;
            if (j == nums2.length || (i < nums1.length && nums1[i] <= nums2[j])) next = nums1[i++];
            else next = nums2[j++];
            if (out.isEmpty() || out.get(out.size() - 1) != next) out.add(next);
        }
        return out.stream().mapToInt(Integer::intValue).toArray();
    }
}
```

```python
class Solution:
    def unionArray(self, nums1, nums2):
        out, i, j = [], 0, 0
        while i < len(nums1) or j < len(nums2):
            if j == len(nums2) or (i < len(nums1) and nums1[i] <= nums2[j]):
                value = nums1[i]
                i += 1
            else:
                value = nums2[j]
                j += 1
            if not out or out[-1] != value:
                out.append(value)
        return out
```

## Mistakes to avoid

- Skipping repeats between the arrays but not inside one array.
- Forgetting the rest of the longer array.

## Test yourself

### Q: Why is it enough to check only the last added value?

Values come out in sorted order, so equal ones come right after each other.

### Q: When is a set the better choice?

When the arrays are not sorted.
