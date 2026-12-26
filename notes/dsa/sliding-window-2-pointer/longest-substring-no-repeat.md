---
title: Longest Substring Without Repeating Characters
summary: Jump the left side past the last copy of the letter
tags: string, sliding window, hash map
problem: DSA-11-03-01
added: 2026-12-27
updated: 2026-12-27
---

![Longest Substring Without Repeating Characters: Jump the left side past the last copy of the letter](images/longest-substring-no-repeat-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Longest valid window.
- **Remember:** left never moves back.
- **Cost:** O(n) time, O(1) space for a fixed alphabet.

## Problem

Return the length of the longest piece of the string in which no character appears twice.

```text
s = "abcddabac"
output = 4, from "abcd"
```

## Approach

| Way | Time | Space |
|---|---|---|
| Every start, stop at a repeat | O(n × alphabet) | O(alphabet) |
| Window with the last place of each letter | O(n) | O(alphabet) |

Steps for the best way:

1. Save the last place of every character.
2. Move `right` over the string.
3. The character was seen inside the window: left = its last place + 1.
4. Save the new place.
5. Update the best length.

## Dry run

s = "abba"

| Letter | Last place | Left | Window | Best |
|---|---|---|---|---|
| a | none | 0 | a | 1 |
| b | none | 0 | ab | 2 |
| b | 1 | 2 | b | 2 |
| a | 0, before left | 2 | ba | 2 |

## Code

```java
class Solution {
    public int longestNonRepeatingSubstring(String s) {
        int[] last = new int[128];
        Arrays.fill(last, -1);
        int left = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            left = Math.max(left, last[c] + 1);
            last[c] = right;
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
```

```python
class Solution:
    def longestNonRepeatingSubstring(self, s):
        last, left, best = {}, 0, 0
        for right, c in enumerate(s):
            left = max(left, last.get(c, -1) + 1)
            last[c] = right
            best = max(best, right - left + 1)
        return best
```

## Mistakes to avoid

- Setting left without `max`: in "abba" it would jump back to 1.
- Using 26 places when the text also has digits and spaces.

## Test yourself

### Q: Which input shows why `max` is needed?

"abba". At the last a, its old place 0 is already outside the window.

### Q: How do you return the piece itself?

Save `left` whenever the best length grows.
