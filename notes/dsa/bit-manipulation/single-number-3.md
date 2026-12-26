---
title: Single Number III
summary: XOR everything, then split by a bit where the two differ
tags: bits, xor
problem: DSA-09-03-04
added: 2026-12-27
updated: 2026-12-27
---

![Single Number III: XOR everything, then split by a bit where the two differ](images/single-number-3-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Pairs cancel, one bit separates the rest.
- **Remember:** x & -x keeps only the lowest set bit.
- **Cost:** O(n) time, O(1) space.

## Problem

Every number appears twice, except two numbers that appear once. Return the two, smaller first.

```text
nums = [1, 2, 1, 3, 5, 2]
output = [3, 5]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Count with a hash map | O(n) | O(n) |
| XOR and two groups | O(n) | O(1) |

Steps for the best way:

1. XOR all numbers. The pairs cancel, so a ^ b is left.
2. Take its lowest set bit. a and b differ there.
3. XOR all numbers that have this bit: one answer.
4. XOR all others: the other answer.

## Dry run

| Group | Numbers | XOR |
|---|---|---|
| All | 1 2 1 3 5 2 | 3 ^ 5 = 6, binary 110 |
| Bit 010 set | 2, 3, 2 | 3 |
| Bit 010 not set | 1, 1, 5 | 5 |

## Code

```java
class Solution {
    public int[] singleNumber(int[] nums) {
        int both = 0;
        for (int number : nums) both ^= number;
        int bit = both & -both;
        int a = 0, b = 0;
        for (int number : nums) {
            if ((number & bit) != 0) a ^= number;
            else b ^= number;
        }
        return new int[] {Math.min(a, b), Math.max(a, b)};
    }
}
```

```python
class Solution:
    def singleNumber(self, nums):
        both = 0
        for number in nums:
            both ^= number
        bit = both & -both
        a = b = 0
        for number in nums:
            if number & bit:
                a ^= number
            else:
                b ^= number
        return sorted([a, b])
```

## Mistakes to avoid

- Writing `number & bit != 0` in Java without brackets: it does not compile.
- Returning a ^ b as if it were an answer.

## Test yourself

### Q: Why do pairs stay together in the two groups?

Equal numbers have equal bits, so both copies go to the same group and cancel.

### Q: Must it be the lowest set bit?

No. Any set bit of a ^ b works, and the lowest is just the easiest to find.
