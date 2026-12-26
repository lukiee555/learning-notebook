---
title: Search in a 2D Matrix II
summary: Start at the top right corner, where every step removes a line
tags: matrix, two pointers
problem: DSA-05-05-03
added: 2026-12-27
updated: 2026-12-27
---

![Search in a 2D Matrix II: Start at the top right corner, where every step removes a line](images/search-2d-matrix-2-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Staircase walk.
- **Remember:** too large: go left, too small: go down.
- **Cost:** O(n + m) time, O(1) space.

## Problem

Every row is sorted from left to right and every column from top to bottom. Return whether `target` is in the matrix.

```text
matrix = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16]], target = 5
output = true
```

## Approach

| Way | Time | Space |
|---|---|---|
| Look at every cell | O(n × m) | O(1) |
| Binary search in every row | O(n log m) | O(1) |
| Staircase | O(n + m) | O(1) |

Steps for the best way:

1. Start at the top right.
2. Equal: found.
3. The value is too large: its whole column is too large below. Go left.
4. The value is too small: its whole row is too small on the left. Go down.
5. Outside the matrix: not found.

## Dry run

| Cell | Value | Move |
|---|---|---|
| row 0, column 3 | 11 | too large, left |
| row 0, column 2 | 7 | too large, left |
| row 0, column 1 | 4 | too small, down |
| row 1, column 1 | 5 | found |

## Code

```java
class Solution {
    public boolean searchMatrix(int[][] matrix, int target) {
        int row = 0, col = matrix[0].length - 1;
        while (row < matrix.length && col >= 0) {
            if (matrix[row][col] == target) return true;
            if (matrix[row][col] > target) col--;
            else row++;
        }
        return false;
    }
}
```

```python
class Solution:
    def searchMatrix(self, matrix, target):
        row, col = 0, len(matrix[0]) - 1
        while row < len(matrix) and col >= 0:
            if matrix[row][col] == target:
                return True
            if matrix[row][col] > target:
                col -= 1
            else:
                row += 1
        return False
```

## Mistakes to avoid

- Starting at the top left: both moves make the value larger, so nothing can be ruled out.
- Checking the column against the number of rows.

## Test yourself

### Q: Which other corner works?

The bottom left. There, up makes the value smaller and right makes it larger.

### Q: How many steps at most?

n + m - 1, because each step removes one row or one column.
