---
title: Search in a 2D Matrix
summary: Read the matrix as one long sorted array
tags: binary search, matrix
problem: DSA-05-05-02
added: 2026-12-27
updated: 2026-12-27
---

![Search in a 2D Matrix: Read the matrix as one long sorted array](images/search-2d-matrix-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** One index for two dimensions.
- **Remember:** row = index / columns, column = index % columns.
- **Cost:** O(log(n × m)) time, O(1) space.

## Problem

Every row is sorted, and each row starts with a number larger than the last of the row above. Return whether `target` is in the matrix.

```text
mat = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]], target = 8
output = true
```

## Approach

| Way | Time | Space |
|---|---|---|
| Look at every cell | O(n × m) | O(1) |
| Find the row, then search in it | O(log n + log m) | O(1) |
| One binary search | O(log(n × m)) | O(1) |

Steps for the best way:

1. Search the places 0 to n × m - 1.
2. Turn mid into a cell: row = mid / m, column = mid % m.
3. Compare and halve, as in a normal binary search.

## Dry run

| low | high | mid | Cell | Next |
|---|---|---|---|---|
| 0 | 11 | 5 | row 1, column 1: 6 | too small |
| 6 | 11 | 8 | row 2, column 0: 9 | too large |
| 6 | 7 | 6 | row 1, column 2: 7 | too small |
| 7 | 7 | 7 | row 1, column 3: 8 | found |

## Code

```java
class Solution {
    public boolean searchMatrix(int[][] mat, int target) {
        int m = mat[0].length, low = 0, high = mat.length * m - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2, value = mat[mid / m][mid % m];
            if (value == target) return true;
            if (value < target) low = mid + 1;
            else high = mid - 1;
        }
        return false;
    }
}
```

```python
class Solution:
    def searchMatrix(self, mat, target):
        m = len(mat[0])
        low, high = 0, len(mat) * m - 1
        while low <= high:
            mid = (low + high) // 2
            value = mat[mid // m][mid % m]
            if value == target:
                return True
            if value < target:
                low = mid + 1
            else:
                high = mid - 1
        return False
```

## Mistakes to avoid

- Dividing by the number of rows instead of the number of columns.
- Using this when only the rows and columns are sorted on their own.

## Test yourself

### Q: Why does the one long array work?

Each row starts above the end of the row before, so reading row by row gives sorted numbers.

### Q: Is O(log n + log m) better than O(log(n × m))?

They are the same, because log(n × m) = log n + log m.
