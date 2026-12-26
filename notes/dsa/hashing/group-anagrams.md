---
title: Group Anagrams
summary: Give all anagrams the same key
tags: string, hash map
after: DSA-04-01-01
link: https://leetcode.com/problems/group-anagrams/
added: 2026-12-27
updated: 2026-12-27
---

![Group Anagrams: Give all anagrams the same key](images/group-anagrams-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Group by a key that ignores order.
- **Remember:** sorted letters, or letter counts, make a good key.
- **Cost:** O(n × k) time with counts, for n words of length k.

## Problem

Put words together that are anagrams of each other. The groups can come in any order.

```text
words = ["eat", "tea", "tan", "ate", "nat", "bat"]
output = [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Compare every word with every group | O(n² × k) | O(n × k) |
| Sorted letters as the key | O(n × k log k) | O(n × k) |
| 26 letter counts as the key | O(n × k) | O(n × k) |

Steps for the best way:

1. Make a map from key to a list of words.
2. Count the letters of a word.
3. Turn the counts into a key.
4. Add the word to the list for that key.
5. Return all lists.

## Dry run

| Word | Key, shown as sorted letters | Group |
|---|---|---|
| eat | aet | eat |
| tea | aet | eat, tea |
| tan | ant | tan |
| ate | aet | eat, tea, ate |
| nat | ant | tan, nat |
| bat | abt | bat |

## Code

```java
class Solution {
    public List<List<String>> groupAnagrams(String[] words) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String word : words) {
            int[] count = new int[26];
            for (char c : word.toCharArray()) count[c - 'a']++;
            groups.computeIfAbsent(Arrays.toString(count), k -> new ArrayList<>()).add(word);
        }
        return new ArrayList<>(groups.values());
    }
}
```

```python
from collections import defaultdict


class Solution:
    def groupAnagrams(self, words):
        groups = defaultdict(list)
        for word in words:
            count = [0] * 26
            for c in word:
                count[ord(c) - ord("a")] += 1
            groups[tuple(count)].append(word)
        return list(groups.values())
```

## Mistakes to avoid

- Using a Java array as the map key: arrays are compared by identity, not by content.
- Using a Python list as a key: make it a tuple first.
- Joining counts without a separator: 1 and 11 look like 11 and 1.

## Test yourself

### Q: When is sorting the letters good enough?

For short words. k log k is then tiny, and the code is one line.

### Q: What makes a good grouping key?

Equal for everything in the group and different for everything else.
