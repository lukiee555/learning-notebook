---
title: Permutation in String
summary: A window of fixed size with matching letter counts
tags: string, sliding window, counting
after: DSA-11-02-01
link: https://leetcode.com/problems/permutation-in-string/
added: 2026-12-27
updated: 2026-12-27
---

![Permutation in String: A window of fixed size with matching letter counts](images/permutation-in-string-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Fixed window, one letter in and one out.
- **Remember:** compare counts, not the order.
- **Cost:** O(n) time, O(1) space for 26 letters.

## Problem

Return true when `s2` contains some order of all letters of `s1` as one piece. Both hold lowercase letters.

```text
s1 = "ab", s2 = "eidbaooo"
output = true, because of "ba"
```

## Approach

| Way | Time | Space |
|---|---|---|
| Try every order of s1 | O(k! × n) | O(k) |
| Sort every window | O(n × k log k) | O(k) |
| Slide the counts | O(n) | O(1) |

Steps for the best way:

1. `need` = letter counts of s1.
2. Add the letter that enters the window: need - 1.
3. Need went below 0: move the left side until it is 0 again.
4. The window has the length of s1: return true.

## Dry run

s1 = "ab", s2 = "eidba"

| Letter | Window after | Length 2? |
|---|---|---|
| e, i, d | empty, not needed | no |
| b | b | no |
| a | ba | yes: true |

## Code

```java
class Solution {
    public boolean checkInclusion(String s1, String s2) {
        int[] need = new int[26];
        for (char c : s1.toCharArray()) need[c - 'a']++;
        int left = 0;
        for (int right = 0; right < s2.length(); right++) {
            int c = s2.charAt(right) - 'a';
            need[c]--;
            while (need[c] < 0) need[s2.charAt(left++) - 'a']++;
            if (right - left + 1 == s1.length()) return true;
        }
        return false;
    }
}
```

```python
from collections import Counter


class Solution:
    def checkInclusion(self, s1, s2):
        need, left = Counter(s1), 0
        for right, c in enumerate(s2):
            need[c] -= 1
            while need[c] < 0:
                need[s2[left]] += 1
                left += 1
            if right - left + 1 == len(s1):
                return True
        return False
```

## Mistakes to avoid

- Counting every window from the start again, which costs O(n × k).
- Checking only that all letters are there, without how often.

## Test yourself

### Q: Why does the right length prove a match?

No letter in the window is over its limit. With the full length, every letter must be used exactly as often as needed.

### Q: How do you find the start of every match?

Save `left` instead of returning, and go on.
