---
title: Trapping Rainwater
summary: The lower side decides how high the water stands
tags: two pointers, array, stack
problem: DSA-12-04-03
added: 2026-12-27
updated: 2026-12-27
---

![Trapping Rainwater: The lower side decides how high the water stands](images/trapping-rain-water-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Two pointers with the highest wall from each side.
- **Remember:** water here = lower of the two highest walls - own height.
- **Cost:** O(n) time, O(1) space.

## Problem

Each number is the height of a bar of width 1. Return how much rain stays between the bars.

```text
height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]
output = 6
```

## Approach

| Way | Time | Space |
|---|---|---|
| For each bar, look for the highest on both sides | O(n²) | O(1) |
| Save the highest from the left and from the right | O(n) | O(n) |
| Two pointers | O(n) | O(1) |

Steps for the best way:

1. Pointers at both ends. Keep the highest wall seen from each side.
2. Work on the side with the lower bar.
3. Raise that side's highest wall if needed.
4. Add highest wall - bar, then move the pointer.

## Dry run

height = [3, 0, 2]

| Left bar | Right bar | Side | Highest there | Water |
|---|---|---|---|---|
| 3 | 2 | right | 2 | 0 |
| 3 | 0 | right | 2 | 2 |
| 3 | 3 | stop | - | 2 in total |

## Code

```java
class Solution {
    public int trap(int[] height) {
        int left = 0, right = height.length - 1;
        int highLeft = 0, highRight = 0, water = 0;
        while (left < right) {
            if (height[left] <= height[right]) {
                highLeft = Math.max(highLeft, height[left]);
                water += highLeft - height[left++];
            } else {
                highRight = Math.max(highRight, height[right]);
                water += highRight - height[right--];
            }
        }
        return water;
    }
}
```

```python
class Solution:
    def trap(self, height):
        left, right = 0, len(height) - 1
        high_left = high_right = water = 0
        while left < right:
            if height[left] <= height[right]:
                high_left = max(high_left, height[left])
                water += high_left - height[left]
                left += 1
            else:
                high_right = max(high_right, height[right])
                water += high_right - height[right]
                right -= 1
        return water
```

## Mistakes to avoid

- Taking the higher of the two walls: water runs over the lower one.
- Adding negative water: raise the highest wall before you subtract.

## Test yourself

### Q: Why is the lower side safe to work on?

The other side has a bar at least as high as everything met on this side, so this side's highest wall is the limit.

### Q: What does a stack solution do?

It fills the water in flat layers between a bar and the next higher bar on each side.
