---
title: Container With Most Water
summary: Start wide and always move the shorter wall
tags: array, two pointers
after: DSA-11-01-01
link: https://leetcode.com/problems/container-with-most-water/
added: 2026-12-27
updated: 2026-12-27
---

![Container With Most Water: Start wide and always move the shorter wall](images/container-with-most-water-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Two pointers from both ends.
- **Remember:** the shorter wall limits the water, so only it may move.
- **Cost:** O(n) time, O(1) space.

## Problem

Each number is the height of a wall. Pick two walls so that the space between them holds the most water. The water is the distance times the shorter wall.

```text
heights = [1, 8, 6, 2, 5, 4, 8, 3, 7]
output = 49: walls 8 and 7, distance 7
```

## Approach

| Way | Time | Space |
|---|---|---|
| Every pair | O(n²) | O(1) |
| Two pointers | O(n) | O(1) |

Steps for the best way:

1. Put one pointer at each end.
2. Water = distance × shorter wall. Keep the best.
3. Move the pointer at the shorter wall inwards.
4. Stop when they meet.

## Dry run

| Left wall | Right wall | Distance | Water | Move |
|---|---|---|---|---|
| 1 | 7 | 8 | 8 | left |
| 8 | 7 | 7 | 49 | right |
| 8 | 3 | 6 | 18 | right |
| 8 | 8 | 5 | 40 | either one |

## Code

```java
class Solution {
    public int maxArea(int[] heights) {
        int left = 0, right = heights.length - 1, best = 0;
        while (left < right) {
            int water = (right - left) * Math.min(heights[left], heights[right]);
            best = Math.max(best, water);
            if (heights[left] < heights[right]) left++;
            else right--;
        }
        return best;
    }
}
```

```python
class Solution:
    def maxArea(self, heights):
        left, right, best = 0, len(heights) - 1, 0
        while left < right:
            best = max(best, (right - left) * min(heights[left], heights[right]))
            if heights[left] < heights[right]:
                left += 1
            else:
                right -= 1
        return best
```

## Mistakes to avoid

- Moving the taller wall: the water can then never grow.
- Mixing it up with trapping rain water, where every place holds water.

## Test yourself

### Q: Why is no better pair lost when the shorter wall moves?

With that wall, every other partner is closer, and the height is still limited by it. So it has already had its best partner.

### Q: What if both walls are equally high?

Either may move. A better pair would need two higher walls, so both have to go anyway.
