---
title: Combination Sum II
summary: Sort, then never start twice with the same value on one level
tags: recursion, backtracking, sorting
problem: DSA-07-03-02
added: 2026-12-27
updated: 2026-12-27
---

![Combination Sum II: Sort, then never start twice with the same value on one level](images/combination-sum-2-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Choose the next number in a loop.
- **Remember:** skip when i > start and the value equals the one before.
- **Cost:** O(2ⁿ × n) time, O(n) space.

## Problem

Return all different sets of numbers that add up to `target`. Each place in the array may be used once, and values can repeat in the array.

```text
candidates = [2, 1, 2, 7, 6, 1, 5], target = 8
output = [[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]
```

## Approach

| Way | Time | Space |
|---|---|---|
| All subsets into a set | O(2ⁿ × n) | O(2ⁿ × n) |
| Backtracking that skips repeats | O(2ⁿ × n) worst | O(n) |

Steps for the best way:

1. Sort the numbers.
2. What is left is 0: save a copy of the path.
3. Loop i from `start`. Skip a value equal to the one before on this level.
4. The number is larger than what is left: stop the loop.
5. Add it, go on from i + 1, then remove it.

## Dry run

[1, 1, 2, 5, 6, 7], target 8

| Path | Left | What happens |
|---|---|---|
| 1, 1, 6 | 0 | save |
| 1, 2, 5 | 0 | save |
| 1, 7 | 0 | save |
| start with the second 1 | skip | same as the first 1 |
| 2, 6 | 0 | save |

## Code

```java
class Solution {
    public List<List<Integer>> combinationSum2(int[] candidates, int target) {
        Arrays.sort(candidates);
        List<List<Integer>> out = new ArrayList<>();
        pick(candidates, 0, target, new ArrayList<>(), out);
        return out;
    }

    private void pick(int[] a, int start, int left, List<Integer> path, List<List<Integer>> out) {
        if (left == 0) {
            out.add(new ArrayList<>(path));
            return;
        }
        for (int i = start; i < a.length && a[i] <= left; i++) {
            if (i > start && a[i] == a[i - 1]) continue;
            path.add(a[i]);
            pick(a, i + 1, left - a[i], path, out);
            path.remove(path.size() - 1);
        }
    }
}
```

```python
class Solution:
    def combinationSum2(self, candidates, target):
        candidates.sort()
        out, path = [], []
        def pick(start, left):
            if left == 0:
                out.append(path[:])
                return
            for i in range(start, len(candidates)):
                value = candidates[i]
                if value > left:
                    break
                if i > start and value == candidates[i - 1]:
                    continue
                path.append(value)
                pick(i + 1, left - value)
                path.pop()
        pick(0, target)
        return out
```

## Mistakes to avoid

- Skipping with `i > 0`: that also removes [1, 1, 6].
- Forgetting to sort, so equal values are not neighbours.
- `path.remove(value)` in Java: with an int it removes by position.

## Test yourself

### Q: Why `i > start`?

The first pick on a level is always allowed, even if it equals the number picked one level above.

### Q: What changes in Combination Sum I?

A number may be used again, so go on from i and not from i + 1. The input has no repeats, so no skipping.
