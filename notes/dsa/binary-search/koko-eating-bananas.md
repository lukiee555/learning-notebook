---
title: Koko Eating Bananas
summary: Guess a speed, check it, halve the guesses
tags: binary search, search on answers
problem: DSA-05-03-04
added: 2026-12-27
updated: 2026-12-27
---

![Koko Eating Bananas: Guess a speed, check it, halve the guesses](images/koko-eating-bananas-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Smallest answer that works.
- **Remember:** if a speed works, every faster speed works too.
- **Cost:** O(n log m) time for the largest pile m, O(1) space.

## Problem

Koko eats `k` bananas an hour. Each hour she eats from one pile only, even when it runs out early. Return the smallest `k` that finishes all piles in `h` hours.

```text
piles = [3, 6, 7, 11], h = 8
output = 4
```

## Approach

| Way | Time | Space |
|---|---|---|
| Try speed 1, 2, 3 and so on | O(n × m) | O(1) |
| Binary search on the speed | O(n log m) | O(1) |

Steps for the best way:

1. The speed lies between 1 and the largest pile.
2. Take the middle speed and add up the hours: pile / speed, rounded up.
3. Hours fit in h: try slower, high = mid.
4. Too many hours: low = mid + 1.
5. low is the answer when the range closes.

## Dry run

| low | high | Speed | Hours | Next |
|---|---|---|---|---|
| 1 | 11 | 6 | 1 + 1 + 2 + 2 = 6 | fits, high = 6 |
| 1 | 6 | 3 | 1 + 2 + 3 + 4 = 10 | too slow, low = 4 |
| 4 | 6 | 5 | 1 + 2 + 2 + 3 = 8 | fits, high = 5 |
| 4 | 5 | 4 | 1 + 2 + 2 + 3 = 8 | fits, high = 4 |

## Code

```java
class Solution {
    public int minimumRateToEatBananas(int[] piles, int h) {
        int low = 1, high = 1;
        for (int pile : piles) high = Math.max(high, pile);
        while (low < high) {
            int speed = low + (high - low) / 2;
            long hours = 0;
            for (int pile : piles) hours += (pile - 1) / speed + 1;
            if (hours <= h) high = speed;
            else low = speed + 1;
        }
        return low;
    }
}
```

```python
class Solution:
    def minimumRateToEatBananas(self, piles, h):
        low, high = 1, max(piles)
        while low < high:
            speed = (low + high) // 2
            hours = sum((pile - 1) // speed + 1 for pile in piles)
            if hours <= h:
                high = speed
            else:
                low = speed + 1
        return low
```

## Mistakes to avoid

- Starting at speed 0, which divides by zero.
- Rounding down, so a half-eaten pile costs nothing.
- An `int` for the hours in Java: the sum can overflow at low speeds.

## Test yourself

### Q: How do you see that binary search fits here?

The answers look like no, no, no, yes, yes, yes. One change means you can halve.

### Q: Name three questions with the same shape.

Ship packages within D days, smallest divisor, and minimum days to make bouquets.
