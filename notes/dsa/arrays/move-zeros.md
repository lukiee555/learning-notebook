---
title: Move Zeros to the End
summary: Write every non-zero number at the next free place
tags: array, two pointers
problem: DSA-03-02-01
added: 2026-12-27
updated: 2026-12-27
---

![Move Zeros to the End: Write every non-zero number at the next free place](images/move-zeros-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** A slow pointer for writing, a fast one for reading.
- **Remember:** the slow pointer marks where the next non-zero goes.
- **Cost:** O(n) time, O(1) space.

## Problem

Move all zeros to the end of the array, in place. The other numbers keep their order.

```text
nums = [0, 1, 4, 0, 5, 2]
result = [1, 4, 5, 2, 0, 0]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Copy the non-zeros into a new array | O(n) | O(n) |
| Two pointers with a swap | O(n) | O(1) |

Steps for the best way:

1. Set `slot = 0`.
2. Read each number from left to right.
3. Not zero: swap it with the number at `slot`, then move `slot` on.
4. Zeros drift to the end by themselves.

## Dry run

| Read | Slot | Array after |
|---|---|---|
| 0 | 0 | 0 1 4 0 5 2 |
| 1 | 0 | 1 0 4 0 5 2 |
| 4 | 1 | 1 4 0 0 5 2 |
| 5 | 2 | 1 4 5 0 0 2 |
| 2 | 3 | 1 4 5 2 0 0 |

## Code

```java
class Solution {
    public void moveZeroes(int[] nums) {
        int slot = 0;
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] != 0) {
                int temp = nums[slot];
                nums[slot++] = nums[i];
                nums[i] = temp;
            }
        }
    }
}
```

```python
class Solution:
    def moveZeroes(self, nums):
        slot = 0
        for i, number in enumerate(nums):
            if number != 0:
                nums[slot], nums[i] = nums[i], nums[slot]
                slot += 1
```

## Mistakes to avoid

- Swapping from both ends, which changes the order of the other numbers.
- Building a new array when the question says in place.

## Test yourself

### Q: What is always true left of `slot`?

Every place there holds a non-zero number, in the original order.

### Q: Swap, or overwrite and then fill with zeros?

Both are O(n). The swap does it in one pass, and overwriting needs a second loop for the zeros.
