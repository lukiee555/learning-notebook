---
title: Two Sum
summary: Find two numbers that add up to a target by remembering what was already seen. Sample note that shows how a DSA note looks.
tags: Sample note, Hash map
problem: DSA-03-03-10
added: 2026-12-27
updated: 2026-12-27
---

![Two sum: the array with the two matching cells, the hash map idea, a dry run, the code, ways to solve it and mistakes](images/two-sum-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** one pass with a hash map. For each number, ask "have I already seen what is missing?"
- **Remember:** look up `target - number` first, store the number after. Then an element never pairs with itself.
- **Cost:** O(n) time on average, O(n) extra space.

## Problem

Given an array and a target, return the positions of two different elements that add up to the target. There is exactly one answer.

```
nums = [2, 7, 11, 15], target = 9
answer: [0, 1]   because 2 + 7 = 9
```

## Approach

1. **Brute force:** try every pair. O(n²) time, O(1) space.
2. **Better:** walk once and keep a map of `value → position`.
3. At each number, look for `target - number` in the map.
4. Found: return both positions. Not found: store this number and go on.

## Dry run

`nums = [3, 2, 4], target = 6`

| Position | Number | Missing | Map before | Result |
|---|---|---|---|---|
| 0 | 3 | 3 | empty | store 3 |
| 1 | 2 | 4 | 3 | store 2 |
| 2 | 4 | 2 | 3, 2 | found, return [1, 2] |

## Code

```java
class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();   // value -> position
        for (int i = 0; i < nums.length; i++) {
            Integer j = seen.get(target - nums[i]);
            if (j != null) return new int[] {j, i};
            seen.put(nums[i], i);
        }
        return new int[] {-1, -1};
    }
}
```

```python
class Solution:
    def twoSum(self, nums, target):
        seen = {}                                       # value -> position
        for i, number in enumerate(nums):
            missing = target - number
            if missing in seen:
                return [seen[missing], i]
            seen[number] = i
        return [-1, -1]
```

## Mistakes to avoid

- **Storing before looking:** with target 6, the first 3 would pair with itself.
- **Sorting and then returning positions:** sorting changes them. Two pointers work only if you keep the original positions or need just the values.
- **Overflow in Java:** `target - nums[i]` can overflow for extreme inputs. Use `long` if the limits allow such values.

## Test yourself

### Q: When are two pointers better than the map?

When the array is already sorted, or only the values are needed. It uses O(1) extra space, plus the sort if you do it yourself.

### Q: How does the code handle duplicates such as [3, 3] with target 6?

The first 3 is stored. The second 3 looks for 3, finds the earlier position, and returns [0, 1].

### Q: How does this lead to 3 Sum?

Sort, fix one number, and solve two sum with two pointers on the rest. Skip equal neighbours to avoid repeated answers. O(n²) time.
