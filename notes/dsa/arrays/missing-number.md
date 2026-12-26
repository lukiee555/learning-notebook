---
title: Find the Missing Number
summary: Pair every index with its number and see what is left
tags: array, xor, maths
problem: DSA-03-02-03
added: 2026-12-27
updated: 2026-12-27
---

![Find the Missing Number: Pair every index with its number and see what is left](images/missing-number-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Equal things cancel out.
- **Remember:** x ^ x = 0, so pairs disappear.
- **Cost:** O(n) time, O(1) space.

## Problem

An array of size `n` holds different numbers from 0 to n. One number of that range is missing. Return it.

```text
nums = [0, 2, 3, 1, 4]
output = 5
```

## Approach

| Way | Time | Space |
|---|---|---|
| Sort and look for the gap | O(n log n) | O(1) extra |
| Mark seen numbers | O(n) | O(n) |
| Sum of 0 to n minus the sum of the array | O(n) | O(1) |
| XOR of both | O(n) | O(1) |

Steps for the best way:

1. Start with `answer = n`.
2. For each index, XOR the index and the number into it.
3. Each number that is present meets its own index and cancels.
4. What stays is the missing number.

## Dry run

nums = [3, 0, 1], so n = 3

| Index | Number | Answer after |
|---|---|---|
| start | none | 3 |
| 0 | 3 | 3 ^ 0 ^ 3 = 0 |
| 1 | 0 | 0 ^ 1 ^ 0 = 1 |
| 2 | 1 | 1 ^ 2 ^ 1 = 2 |

## Code

```java
class Solution {
    public int missingNumber(int[] nums) {
        int answer = nums.length;
        for (int i = 0; i < nums.length; i++) answer ^= i ^ nums[i];
        return answer;
    }
}
```

```python
class Solution:
    def missingNumber(self, nums):
        answer = len(nums)
        for i, number in enumerate(nums):
            answer ^= i ^ number
        return answer
```

## Mistakes to avoid

- Leaving `n` itself out of the XOR or the sum.
- Overflow in Java with the sum way for a large n: use `long`.

## Test yourself

### Q: Why does the order of the numbers not matter for XOR?

XOR can be done in any order, so equal numbers always meet and give 0.

### Q: What if two numbers are missing?

XOR gives the two mixed together. Split the numbers by one bit where they differ, or use sum and sum of squares.
