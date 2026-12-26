---
title: Print a Matrix in Spiral Order
summary: Peel the matrix like an onion with four walls
tags: matrix, simulation
problem: DSA-03-03-04
added: 2026-12-27
updated: 2026-12-27
---

![Print a Matrix in Spiral Order: Peel the matrix like an onion with four walls](images/spiral-matrix-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Four borders that move in.
- **Remember:** check the borders again before the bottom row and left column.
- **Cost:** O(n × m) time, O(1) extra space.

## Problem

Return all values of a matrix in clockwise spiral order, starting at the top left.

```text
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
output = [1, 2, 3, 6, 9, 8, 7, 4, 5]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Walk, turn at a visited cell | O(n × m) | O(n × m) |
| Four borders | O(n × m) | O(1) extra |

Steps for the best way:

1. Set top, bottom, left and right.
2. Top row from left to right, then top + 1.
3. Right column from top to bottom, then right - 1.
4. Rows left? Bottom row from right to left, then bottom - 1.
5. Columns left? Left column from bottom to top, then left + 1.
6. Repeat while the borders do not cross.

## Dry run

The 3 × 3 matrix above

| Part | Values |
|---|---|
| Top row | 1, 2, 3 |
| Right column | 6, 9 |
| Bottom row | 8, 7 |
| Left column | 4 |
| Next round, top row | 5 |

## Code

```java
class Solution {
    public List<Integer> spiralOrder(int[][] matrix) {
        List<Integer> out = new ArrayList<>();
        int top = 0, bottom = matrix.length - 1;
        int left = 0, right = matrix[0].length - 1;
        while (top <= bottom && left <= right) {
            for (int c = left; c <= right; c++) out.add(matrix[top][c]);
            top++;
            for (int r = top; r <= bottom; r++) out.add(matrix[r][right]);
            right--;
            if (top <= bottom) {
                for (int c = right; c >= left; c--) out.add(matrix[bottom][c]);
                bottom--;
            }
            if (left <= right) {
                for (int r = bottom; r >= top; r--) out.add(matrix[r][left]);
                left++;
            }
        }
        return out;
    }
}
```

```python
class Solution:
    def spiralOrder(self, matrix):
        out = []
        top, bottom = 0, len(matrix) - 1
        left, right = 0, len(matrix[0]) - 1
        while top <= bottom and left <= right:
            out += matrix[top][left:right + 1]
            top += 1
            out += [matrix[r][right] for r in range(top, bottom + 1)]
            right -= 1
            if top <= bottom:
                out += [matrix[bottom][c] for c in range(right, left - 1, -1)]
                bottom -= 1
            if left <= right:
                out += [matrix[r][left] for r in range(bottom, top - 1, -1)]
                left += 1
        return out
```

## Mistakes to avoid

- Leaving out the two middle checks: a single row or column is then printed twice.
- Reading the number of columns from the wrong place.

## Test yourself

### Q: Which matrix shows the bug when the checks are missing?

A matrix with one row, such as [[1, 2, 3]]. Without the check it goes back over 2 and 1.

### Q: How do you fill a matrix in spiral order?

The same four loops, but write a counter instead of reading.
