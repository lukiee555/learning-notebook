---
title: Longest Substring With At Most K Distinct Characters
summary: A window with a count map that may hold k keys
tags: string, sliding window, hash map
problem: DSA-11-03-04
added: 2026-12-27
updated: 2026-12-27
---

![Longest Substring With At Most K Distinct Characters: A window with a count map that may hold k keys](images/longest-substring-k-distinct-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Longest valid window.
- **Remember:** remove a letter from the map when its count is 0.
- **Cost:** O(n) time, O(k) space.

## Problem

Return the length of the longest piece of the string with at most `k` different characters.

```text
s = "aababbcaacc", k = 2
output = 6, from "aababb"
```

## Approach

| Way | Time | Space |
|---|---|---|
| Every start and end | O(n²) | O(k) |
| Window with counts | O(n) | O(k) |

Steps for the best way:

1. Add the right character to the count map.
2. More than k keys: take out the left character and move left.
3. Its count is 0: delete the key.
4. Update the best length.

## Dry run

s = "aabbc", k = 2

| Letter | Counts | Window | Best |
|---|---|---|---|
| a, a | a 2 | aa | 2 |
| b, b | a 2, b 2 | aabb | 4 |
| c | a 2, b 2, c 1 | too many: shrink | 4 |
| c | b 2, c 1 | bbc | 4 |

## Code

```java
class Solution {
    public int kDistinctChar(String s, int k) {
        Map<Character, Integer> count = new HashMap<>();
        int left = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            count.merge(s.charAt(right), 1, Integer::sum);
            while (count.size() > k) {
                char out = s.charAt(left++);
                if (count.merge(out, -1, Integer::sum) == 0) count.remove(out);
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
```

```python
from collections import defaultdict


class Solution:
    def kDistinctChar(self, s, k):
        count, left, best = defaultdict(int), 0, 0
        for right, c in enumerate(s):
            count[c] += 1
            while len(count) > k:
                count[s[left]] -= 1
                if count[s[left]] == 0:
                    del count[s[left]]
                left += 1
            best = max(best, right - left + 1)
        return best
```

## Mistakes to avoid

- Leaving keys with count 0 in the map, so its size is wrong.
- Looping while left < n instead of while there are too many keys.

## Test yourself

### Q: How is this the same as Fruit Into Baskets?

The baskets are k = 2 and the fruit types are the characters.

### Q: How do you count windows with exactly k different characters?

At most k minus at most k - 1.
