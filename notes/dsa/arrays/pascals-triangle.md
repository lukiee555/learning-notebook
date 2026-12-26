---
title: Pascal's Triangle
summary: Each value comes from the one before it in the row
tags: maths, array, combinations
problem: DSA-03-03-07
also: DSA-03-03-05, DSA-03-03-06
added: 2026-12-27
updated: 2026-12-27
---

![Pascal's Triangle: Each value comes from the one before it in the row](images/pascals-triangle-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Build each row from left to right.
- **Remember:** next = value × (row - col) / col.
- **Cost:** O(n²) time for n rows, O(1) extra space.

## Problem

In Pascal's triangle every inner value is the sum of the two above it. The three usual questions are: one value, one row, or the first `n` rows.

```text
n = 5
output = [[1], [1,1], [1,2,1], [1,3,3,1], [1,4,6,4,1]]
```

## Approach

| Way | Time | Space |
|---|---|---|
| One value: C(row - 1, col - 1) in a short loop | O(col) | O(1) |
| One row: use the rule once for each place | O(row) | O(1) extra |
| All rows: add the two values above | O(n²) | O(1) extra |
| All rows: build each row with the rule | O(n²) | O(1) extra |

Steps for the best way:

1. Every row starts with 1.
2. For col = 1 to row - 1: multiply by `row - col`.
3. Divide by `col`. It always divides evenly.
4. Do this for rows 1 to n.

## Dry run

Row 5

| col | Rule | Value |
|---|---|---|
| start | first value | 1 |
| 1 | 1 × 4 / 1 | 4 |
| 2 | 4 × 3 / 2 | 6 |
| 3 | 6 × 2 / 3 | 4 |
| 4 | 4 × 1 / 4 | 1 |

## Code

```java
class Solution {
    public List<List<Integer>> pascalTriangleIII(int n) {
        List<List<Integer>> out = new ArrayList<>();
        for (int row = 1; row <= n; row++) out.add(row(row));
        return out;
    }

    private List<Integer> row(int row) {            // question II
        List<Integer> out = new ArrayList<>();
        long value = 1;
        out.add(1);
        for (int col = 1; col < row; col++) {
            value = value * (row - col) / col;
            out.add((int) value);
        }
        return out;
    }

    private int value(int r, int c) {               // question I, counted from 1
        long value = 1;
        for (int i = 1; i < c; i++) value = value * (r - i) / i;
        return (int) value;
    }
}
```

```python
from math import comb


class Solution:
    def pascalTriangleIII(self, n):
        return [self.row(r) for r in range(1, n + 1)]

    def row(self, r):  # question II
        out = [1]
        for col in range(1, r):
            out.append(out[-1] * (r - col) // col)
        return out

    def value(self, r, c):  # question I, counted from 1
        return comb(r - 1, c - 1)
```

## Mistakes to avoid

- Dividing before multiplying, which loses the remainder.
- Using `int` for the product in Java: it can overflow before the division.
- Mixing rows counted from 0 with rows counted from 1.

## Test yourself

### Q: Why is the division always exact?

After step col the value is a number of combinations, C(row - 1, col), which is always whole.

### Q: Which way is best for a single value?

The short loop for C(row - 1, col - 1). There is no need to build the rows above.
