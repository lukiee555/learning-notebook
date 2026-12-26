---
title: Leaders in an Array
summary: Read from the right and remember the largest
tags: array
problem: DSA-03-03-02
added: 2026-12-27
updated: 2026-12-27
---

![Leaders in an Array: Read from the right and remember the largest](images/leaders-in-array-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Scan from the side that decides.
- **Remember:** larger than the best so far on the right means leader.
- **Cost:** O(n) time, O(1) extra space.

## Problem

A leader is strictly larger than every number to its right. The last number is always a leader. Return all leaders in the order they appear.

```text
nums = [1, 2, 5, 3, 1, 2]
output = [5, 3, 2]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Compare each number with all to its right | O(n²) | O(1) extra |
| One scan from the right | O(n) | O(1) extra |

Steps for the best way:

1. Start at the last number with `best` very small.
2. Larger than `best`: save it and make it the new `best`.
3. Go left until the start.
4. Reverse what you saved.

## Dry run

| Number | Best before | Leader? |
|---|---|---|
| 2 | none | yes |
| 1 | 2 | no |
| 3 | 2 | yes |
| 5 | 3 | yes |
| 2 | 5 | no |
| 1 | 5 | no |

## Code

```java
class Solution {
    public ArrayList<Integer> leaders(int[] nums) {
        ArrayList<Integer> out = new ArrayList<>();
        int best = Integer.MIN_VALUE;
        for (int i = nums.length - 1; i >= 0; i--) {
            if (nums[i] > best || i == nums.length - 1) {
                out.add(nums[i]);
                best = nums[i];
            }
        }
        Collections.reverse(out);
        return out;
    }
}
```

```python
class Solution:
    def leaders(self, nums):
        out, best = [], float("-inf")
        for number in reversed(nums):
            if number > best:
                out.append(number)
                best = number
        return out[::-1]
```

## Mistakes to avoid

- Using >= when the question says strictly larger.
- Forgetting to reverse the answer.

## Test yourself

### Q: Why scan from the right?

Being a leader depends only on the numbers to the right, so by then you already know their maximum.

### Q: How would you find numbers larger than all to their left?

The same scan from the left.
