---
title: Rotate a Matrix by 90 Degrees
summary: Flip over the diagonal, then reverse every row
tags: matrix
problem: DSA-03-03-08
added: 2026-12-27
updated: 2026-12-27
---

![Rotate a Matrix by 90 Degrees: Flip over the diagonal, then reverse every row](images/rotate-matrix-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Two easy flips make one turn.
- **Remember:** clockwise = transpose, then reverse the rows.
- **Cost:** O(n²) time, O(1) space.

## Problem

Rotate an n × n matrix by 90 degrees clockwise, in place.

```text
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
result = [[7, 4, 1], [8, 5, 2], [9, 6, 3]]
```

## Approach

| Way | Time | Space |
|---|---|---|
| New matrix: (i, j) goes to (j, n - 1 - i) | O(n²) | O(n²) |
| Transpose and reverse | O(n²) | O(1) |

Steps for the best way:

1. Transpose: swap (i, j) with (j, i).
2. Do it only for j > i, or you swap everything back.
3. Reverse every row.

## Dry run

The value 2, which starts at row 0, column 1

| Step | Where 2 is |
|---|---|
| Start | row 0, column 1 |
| After the transpose | row 1, column 0 |
| After the reverse | row 1, column 2 |

## Code

```java
class Solution {
    public void rotateMatrix(int[][] matrix) {
        int n = matrix.length;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int temp = matrix[i][j];
                matrix[i][j] = matrix[j][i];
                matrix[j][i] = temp;
            }
        }
        for (int[] row : matrix) {
            for (int a = 0, b = n - 1; a < b; a++, b--) {
                int temp = row[a];
                row[a] = row[b];
                row[b] = temp;
            }
        }
    }
}
```

```python
class Solution:
    def rotateMatrix(self, matrix):
        n = len(matrix)
        for i in range(n):
            for j in range(i + 1, n):
                matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
        for row in matrix:
            row.reverse()
```

## Mistakes to avoid

- Transposing with j from 0, which swaps each pair twice.
- Assigning a new matrix to the variable: the caller keeps the old one.

## Test yourself

### Q: How do you turn it counterclockwise?

Transpose, then reverse every column. Or reverse every row first and then transpose.

### Q: And by 180 degrees?

Reverse the order of the rows, then reverse every row.
