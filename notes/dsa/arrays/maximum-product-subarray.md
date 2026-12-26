---
title: Maximum Product Subarray
summary: Multiply from both ends and start again after a zero
tags: array, prefix
problem: DSA-03-04-05
added: 2026-12-27
updated: 2026-12-27
---

![Maximum Product Subarray: Multiply from both ends and start again after a zero](images/maximum-product-subarray-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Best product starts at one end of a zero-free part.
- **Remember:** an even number of minus signs gives a positive product.
- **Cost:** O(n) time, O(1) space.

## Problem

Return the largest product of a run of neighbouring numbers. The run holds at least one number.

```text
nums = [4, 5, 3, 7, 1, 2]     gives 840
nums = [-5, 0, -2]            gives 0
```

## Approach

| Way | Time | Space |
|---|---|---|
| Every run | O(n²) | O(1) |
| Keep the largest and smallest product so far | O(n) | O(1) |
| Products from the left and from the right | O(n) | O(1) |

Steps for the best way:

1. Keep `left = 1` and `right = 1`.
2. A product became 0: set it back to 1.
3. Multiply `left` by the next number from the front.
4. Multiply `right` by the next number from the back.
5. Keep the largest of all products.

## Dry run

nums = [2, 3, -2, 4]

| i | Left product | Right product | Best |
|---|---|---|---|
| 0 | 2 | 4 | 4 |
| 1 | 6 | -8 | 6 |
| 2 | -12 | -24 | 6 |
| 3 | -48 | -48 | 6 |

## Code

```java
class Solution {
    public int maxProduct(int[] nums) {
        int n = nums.length, best = Integer.MIN_VALUE;
        int left = 1, right = 1;
        for (int i = 0; i < n; i++) {
            if (left == 0) left = 1;
            if (right == 0) right = 1;
            left *= nums[i];
            right *= nums[n - 1 - i];
            best = Math.max(best, Math.max(left, right));
        }
        return best;
    }
}
```

```python
class Solution:
    def maxProduct(self, nums):
        best, left, right = float("-inf"), 1, 1
        for a, b in zip(nums, reversed(nums)):
            left = (left or 1) * a
            right = (right or 1) * b
            best = max(best, left, right)
        return best
```

## Mistakes to avoid

- Using Kadane as it is: a negative product can become the best after one more negative number.
- Resetting to 1 before the zero itself was counted.

## Test yourself

### Q: Why do products from both ends cover the answer?

With an even number of minus signs, take the whole part. With an odd number, drop everything up to the first or from the last negative number. Both leave a run that touches an end.

### Q: Why does the other way track the smallest product too?

The smallest product may be a large negative number, and one more negative number turns it into the largest.
