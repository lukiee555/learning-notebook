---
title: Valid Anagram
summary: Same letters, same counts
tags: string, hash map, counting
after: DSA-04-01-01
link: https://leetcode.com/problems/valid-anagram/
added: 2026-12-27
updated: 2026-12-27
---

![Valid Anagram: Same letters, same counts](images/valid-anagram-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Count up with one word, down with the other.
- **Remember:** different lengths can never match.
- **Cost:** O(n) time, O(1) space for 26 letters.

## Problem

Return true when `t` uses exactly the letters of `s`, each as often as in `s`. Both hold lowercase letters.

```text
s = "listen", t = "silent"    gives true
s = "rat", t = "car"          gives false
```

## Approach

| Way | Time | Space |
|---|---|---|
| Sort both words and compare | O(n log n) | O(n) |
| Count the letters | O(n) | O(1) |

Steps for the best way:

1. Different lengths: return false.
2. Go through both words together.
3. Add 1 for the letter in s, take away 1 for the letter in t.
4. All counts must be 0 at the end.

## Dry run

s = "rat", t = "car"

| Position | +1 | -1 | Counts that are not 0 |
|---|---|---|---|
| 0 | r | c | r 1, c -1 |
| 1 | a | a | r 1, c -1 |
| 2 | t | r | t 1, c -1: false |

## Code

```java
class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] count = new int[26];
        for (int i = 0; i < s.length(); i++) {
            count[s.charAt(i) - 'a']++;
            count[t.charAt(i) - 'a']--;
        }
        for (int c : count) if (c != 0) return false;
        return true;
    }
}
```

```python
from collections import Counter


class Solution:
    def isAnagram(self, s, t):
        return Counter(s) == Counter(t)
```

## Mistakes to avoid

- Comparing sets of letters: "aab" and "abb" have the same set.
- Using 26 places when the text can hold any character: use a map then.

## Test yourself

### Q: How do you find all anagrams of a word inside a long text?

Slide a window of the word's length and keep the counts up to date.

### Q: Why is the space O(1)?

The array always has 26 places, however long the words are.
