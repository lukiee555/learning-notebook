---
title: Minimum Window Substring
summary: Grow until everything is inside, then squeeze
tags: string, sliding window, hash map
problem: DSA-11-03-06
added: 2026-12-27
updated: 2026-12-27
---

![Minimum Window Substring: Grow until everything is inside, then squeeze](images/minimum-window-substring-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Shortest valid window.
- **Remember:** count how many letters are still missing.
- **Cost:** O(n + m) time, O(1) space for a fixed alphabet.

## Problem

Return the shortest piece of `s` that holds all characters of `t`, each at least as often as in `t`. Return an empty string when there is none.

```text
s = "ADOBECODEBANC", t = "ABC"
output = "BANC"
```

## Approach

| Way | Time | Space |
|---|---|---|
| Every piece | O(n²) | O(alphabet) |
| Window with a missing counter | O(n + m) | O(alphabet) |

Steps for the best way:

1. `need` holds the counts of t. `missing` = length of t.
2. A letter enters. If it was still needed, missing - 1. Then need - 1.
3. While missing is 0: save the window if it is shorter.
4. Take out the left letter: need + 1. If need is now above 0, missing + 1.

## Dry run

| Right reaches | Window that has all | Best |
|---|---|---|
| C at 5 | ADOBEC | ADOBEC, 6 |
| A at 10 | CODEBA | ADOBEC, 6 |
| C at 12 | BANC | BANC, 4 |

## Code

```java
class Solution {
    public String minWindow(String s, String t) {
        int[] need = new int[128];
        for (char c : t.toCharArray()) need[c]++;
        int missing = t.length(), left = 0, start = 0, best = Integer.MAX_VALUE;
        for (int right = 0; right < s.length(); right++) {
            if (need[s.charAt(right)]-- > 0) missing--;
            while (missing == 0) {
                if (right - left + 1 < best) {
                    best = right - left + 1;
                    start = left;
                }
                if (++need[s.charAt(left++)] > 0) missing++;
            }
        }
        return best == Integer.MAX_VALUE ? "" : s.substring(start, start + best);
    }
}
```

```python
from collections import Counter


class Solution:
    def minWindow(self, s, t):
        need, missing, left, best = Counter(t), len(t), 0, None
        for right, c in enumerate(s):
            if need[c] > 0:
                missing -= 1
            need[c] -= 1
            while missing == 0:
                if best is None or right - left < best[1] - best[0]:
                    best = (left, right)
                need[s[left]] += 1
                if need[s[left]] > 0:
                    missing += 1
                left += 1
        return s[best[0]:best[1] + 1] if best else ""
```

## Mistakes to avoid

- Ignoring repeated letters in t: "aa" needs two.
- Saving the best window only once, before squeezing.

## Test yourself

### Q: What does a negative number in `need` mean?

The window has more of that letter than it needs, so one can leave safely.

### Q: Why is `missing` better than comparing two maps?

It tells in O(1) whether the window is valid.
