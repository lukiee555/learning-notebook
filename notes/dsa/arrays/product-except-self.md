---
title: Product of Array Except Self
summary: Everything to the left times everything to the right
tags: array, prefix
after: DSA-03-02-05
link: https://leetcode.com/problems/product-of-array-except-self/
added: 2026-12-27
updated: 2026-12-27
---

![Product of Array Except Self: Everything to the left times everything to the right](images/product-except-self-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** One pass from the left, one from the right.
- **Remember:** no division, so zeros are no problem.
- **Cost:** O(n) time, O(1) extra space.

## Problem

Return an array where each place holds the product of all other numbers. Do it without division.

```text
nums = [1, 2, 3, 4]
output = [24, 12, 8, 6]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Multiply all others for each place | O(n²) | O(1) extra |
| Two extra arrays for left and right products | O(n) | O(n) |
| Left products in the answer, right product in one variable | O(n) | O(1) extra |

Steps for the best way:

1. `answer[i]` = product of everything left of i.
2. Go back from the right with `right = 1`.
3. Multiply `answer[i]` by `right`.
4. Then multiply `right` by `nums[i]`.

## Dry run

nums = [1, 2, 3, 4], second pass

| i | Left product | Right | Answer |
|---|---|---|---|
| 3 | 6 | 1 | 6 |
| 2 | 2 | 4 | 8 |
| 1 | 1 | 12 | 12 |
| 0 | 1 | 24 | 24 |

## Code

```java
class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] answer = new int[n];
        int left = 1;
        for (int i = 0; i < n; i++) {
            answer[i] = left;
            left *= nums[i];
        }
        int right = 1;
        for (int i = n - 1; i >= 0; i--) {
            answer[i] *= right;
            right *= nums[i];
        }
        return answer;
    }
}
```

```python
class Solution:
    def productExceptSelf(self, nums):
        n = len(nums)
        answer, left, right = [1] * n, 1, 1
        for i in range(n):
            answer[i] = left
            left *= nums[i]
        for i in range(n - 1, -1, -1):
            answer[i] *= right
            right *= nums[i]
        return answer
```

## Mistakes to avoid

- Dividing the full product by each number: it breaks when there is a zero.
- Multiplying `right` by `nums[i]` before using it.

## Test yourself

### Q: What happens with one zero in the array?

Only the zero's own place gets a non-zero answer. All others include the zero.

### Q: Where else does a left pass plus a right pass help?

Trapping rain water, and candy: each place needs facts from both sides.
