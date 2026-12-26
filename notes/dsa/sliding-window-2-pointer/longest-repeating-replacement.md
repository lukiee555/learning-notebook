---
title: Longest Repeating Character Replacement
summary: Keep the most common letter and change the rest
tags: string, sliding window, counting
problem: DSA-11-03-05
added: 2026-12-27
updated: 2026-12-27
---

![Longest Repeating Character Replacement: Keep the most common letter and change the rest](images/longest-repeating-replacement-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Longest valid window.
- **Remember:** changes needed = window length - most frequent count.
- **Cost:** O(n) time, O(1) space for 26 letters.

## Problem

You may change at most `k` letters of an uppercase string. Return the length of the longest piece that can become one repeated letter.

```text
s = "BAABAABBBAAA", k = 2
output = 6, by changing the two Bs in "AABAAB"
```

## Approach

| Way | Time | Space |
|---|---|---|
| Every piece | O(n²) | O(26) |
| Window with counts | O(n) | O(26) |

Steps for the best way:

1. Count the letter that enters.
2. Update `top`, the highest count seen in a window.
3. Length - top is more than k: take out the left letter and move left.
4. Update the best length.

## Dry run

s = "AABAB", k = 1

| Letter | Window | Top | Changes | Best |
|---|---|---|---|---|
| A, A | AA | 2 | 0 | 2 |
| B | AAB | 2 | 1 | 3 |
| A | AABA | 3 | 1 | 4 |
| B | AABAB, shrink | 3 | 2 | 4 |

## Code

```java
class Solution {
    public int characterReplacement(String s, int k) {
        int[] count = new int[26];
        int left = 0, top = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            top = Math.max(top, ++count[s.charAt(right) - 'A']);
            if (right - left + 1 - top > k) count[s.charAt(left++) - 'A']--;
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
```

```python
from collections import defaultdict


class Solution:
    def characterReplacement(self, s, k):
        count, left, top, best = defaultdict(int), 0, 0, 0
        for right, c in enumerate(s):
            count[c] += 1
            top = max(top, count[c])
            if right - left + 1 - top > k:
                count[s[left]] -= 1
                left += 1
            best = max(best, right - left + 1)
        return best
```

## Mistakes to avoid

- Finding the highest count again on every shrink: it works, but it is not needed.
- Counting changes for one fixed letter only.

## Test yourself

### Q: `top` is not lowered when the window shrinks. Why is the answer still right?

A longer answer needs a higher top. An old, too high top only keeps the window at its best size, it never makes a wrong size the best.

### Q: How is Max Consecutive Ones III the same question?

Zeros are the letters to change, and only ones may be kept.
