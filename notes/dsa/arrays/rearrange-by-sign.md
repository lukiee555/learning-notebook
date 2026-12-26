---
title: Rearrange Array Elements by Sign
summary: Positives go to even places, negatives to odd places
tags: array, two pointers
problem: DSA-03-03-03
added: 2026-12-27
updated: 2026-12-27
---

![Rearrange Array Elements by Sign: Positives go to even places, negatives to odd places](images/rearrange-by-sign-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Two write pointers, each jumping by 2.
- **Remember:** positive starts at 0, negative starts at 1.
- **Cost:** O(n) time, O(n) space.

## Problem

The array has equally many positive and negative numbers. Return them with alternating signs, starting with a positive one. Numbers of the same sign keep their order.

```text
nums = [2, 4, 5, -1, -3, -4]
output = [2, -1, 4, -3, 5, -4]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Two lists, then mix them | O(n) in 2 passes | O(n) |
| Write straight to the right place | O(n) in 1 pass | O(n) |

Steps for the best way:

1. Make the answer array.
2. `positive = 0` and `negative = 1` are the next places.
3. Write each number at the place for its sign.
4. Move that place on by 2.

## Dry run

| Number | Written at | Answer |
|---|---|---|
| 2 | 0 | 2 _ _ _ _ _ |
| 4 | 2 | 2 _ 4 _ _ _ |
| 5 | 4 | 2 _ 4 _ 5 _ |
| -1 | 1 | 2 -1 4 _ 5 _ |
| -3 | 3 | 2 -1 4 -3 5 _ |
| -4 | 5 | 2 -1 4 -3 5 -4 |

## Code

```java
class Solution {
    public int[] rearrangeArray(int[] nums) {
        int[] out = new int[nums.length];
        int positive = 0, negative = 1;
        for (int number : nums) {
            if (number > 0) {
                out[positive] = number;
                positive += 2;
            } else {
                out[negative] = number;
                negative += 2;
            }
        }
        return out;
    }
}
```

```python
class Solution:
    def rearrangeArray(self, nums):
        out = [0] * len(nums)
        positive, negative = 0, 1
        for number in nums:
            if number > 0:
                out[positive] = number
                positive += 2
            else:
                out[negative] = number
                negative += 2
        return out
```

## Mistakes to avoid

- Swapping in place, which breaks the order inside each sign.
- Using this one-pass version when the counts are not equal.

## Test yourself

### Q: What changes when there are more positives than negatives?

Keep two lists, alternate while both have numbers, then add the rest at the end.

### Q: Why is O(1) space hard here?

Keeping the order while swapping needs moving many numbers, so in-place versions cost more time.
