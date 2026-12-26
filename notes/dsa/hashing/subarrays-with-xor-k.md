---
title: Count Subarrays with XOR K
summary: Ask how many earlier prefixes fit this one
tags: array, prefix, xor, hash map
problem: DSA-04-02-05
added: 2026-12-27
updated: 2026-12-27
---

![Count Subarrays with XOR K: Ask how many earlier prefixes fit this one](images/subarrays-with-xor-k-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Prefix value plus a map of counts.
- **Remember:** earlier prefix = current prefix ^ k.
- **Cost:** O(n) time on average, O(n) space.

## Problem

Count the runs of neighbouring numbers whose XOR is `k`.

```text
nums = [4, 2, 2, 6, 4], k = 6
output = 4: [4,2], [4,2,2,6,4], [2,2,6], [6]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Every run | O(n²) | O(1) |
| Prefix XOR and a hash map | O(n) average | O(n) |

Steps for the best way:

1. Start the map with prefix 0 seen once.
2. XOR the number into `prefix`.
3. Add how often `prefix ^ k` was seen before.
4. Then count this prefix in the map.

## Dry run

| Number | Prefix | Look for prefix ^ 6 | Found | Total |
|---|---|---|---|---|
| 4 | 4 | 2 | 0 | 0 |
| 2 | 6 | 0 | 1 | 1 |
| 2 | 4 | 2 | 0 | 1 |
| 6 | 2 | 4 | 2 | 3 |
| 4 | 6 | 0 | 1 | 4 |

## Code

```java
class Solution {
    public int subarraysWithXorK(int[] nums, int k) {
        Map<Integer, Integer> seen = new HashMap<>();
        seen.put(0, 1);
        int prefix = 0, count = 0;
        for (int number : nums) {
            prefix ^= number;
            count += seen.getOrDefault(prefix ^ k, 0);
            seen.merge(prefix, 1, Integer::sum);
        }
        return count;
    }
}
```

```python
from collections import defaultdict


class Solution:
    def subarraysWithXorK(self, nums, k):
        seen = defaultdict(int, {0: 1})
        prefix = count = 0
        for number in nums:
            prefix ^= number
            count += seen[prefix ^ k]
            seen[prefix] += 1
        return count
```

## Mistakes to avoid

- Forgetting that prefix 0 is seen once at the start: runs from index 0 get lost.
- Storing the prefix before looking it up, which is wrong when k is 0.

## Test yourself

### Q: Why does `prefix ^ k` give the earlier prefix?

The XOR of a run is prefix ^ earlier. We want that to be k, so earlier = prefix ^ k.

### Q: What changes for a sum of k?

Only the maths: look for `prefix - k` instead.
