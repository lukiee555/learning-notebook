---
title: Find the Repeating and Missing Numbers
summary: Two unknowns need two equations
tags: array, maths, xor
problem: DSA-03-04-02
added: 2026-12-27
updated: 2026-12-27
---

![Find the Repeating and Missing Numbers: Two unknowns need two equations](images/repeating-and-missing-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Compare the sums with what they should be.
- **Remember:** difference of sums, then difference of squares.
- **Cost:** O(n) time, O(1) space.

## Problem

An array should hold 1 to n once each. One number appears twice, so another is missing. Return [repeating, missing].

```text
nums = [3, 5, 4, 1, 1]
output = [1, 2]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Count array | O(n) | O(n) |
| Sum and sum of squares | O(n) | O(1) |
| XOR, split into two groups | O(n) | O(1) |

Steps for the best way:

1. Let r be the repeating and m the missing number.
2. `d` = real sum - expected sum = r - m.
3. `s` = real squares - expected squares = r² - m².
4. Then s / d = r + m.
5. r = (d + s / d) / 2, and m = r - d.

## Dry run

nums = [3, 5, 4, 1, 1]

| What | Real | Expected | Difference |
|---|---|---|---|
| Sum | 14 | 15 | d = -1 |
| Squares | 52 | 55 | s = -3 |
| s / d |  |  | r + m = 3 |
| Answer |  |  | r = 1, m = 2 |

## Code

```java
class Solution {
    public int[] findMissingRepeatingNumbers(int[] nums) {
        long d = 0, s = 0;
        for (int i = 0; i < nums.length; i++) {
            long expected = i + 1, real = nums[i];
            d += real - expected;
            s += real * real - expected * expected;
        }
        long total = s / d;
        int repeating = (int) ((d + total) / 2);
        return new int[] {repeating, (int) (repeating - d)};
    }
}
```

```python
class Solution:
    def findMissingRepeatingNumbers(self, nums):
        d = sum(nums) - sum(range(1, len(nums) + 1))
        s = sum(x * x for x in nums) - sum(x * x for x in range(1, len(nums) + 1))
        total = s // d
        repeating = (d + total) // 2
        return [repeating, repeating - d]
```

## The XOR way

XOR all numbers of the array with 1 to n. Everything cancels except r and m, so you get `r ^ m`. Pick one bit that is set in it: r and m differ there. Split all numbers into two groups by that bit and XOR each group. One group gives r and the other gives m. Look through the array once to see which one is there.

## Mistakes to avoid

- Using `int` for the squares in Java: they overflow quickly.
- Mixing up the order of the two answers.

## Test yourself

### Q: Can d be 0?

No. The repeating and the missing number are different, so r - m is never 0.

### Q: When do you prefer the XOR way?

When the sums could get too large even for `long`. XOR never grows.
