---
title: Valid Sudoku
summary: One look at each cell, three places to check
tags: matrix, hash set
after: DSA-03-04-06
link: https://leetcode.com/problems/valid-sudoku/
added: 2026-12-27
updated: 2026-12-27
---

![Valid Sudoku: One look at each cell, three places to check](images/valid-sudoku-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Remember what each row, column and box has seen.
- **Remember:** the box number is row / 3 × 3 + column / 3.
- **Cost:** O(81) time and space, so constant.

## Problem

A 9 × 9 board is partly filled with digits, and empty cells hold a dot. Return true when no row, column or 3 × 3 box has the same digit twice. The board does not need to be solvable.

```text
two 8s in one column, one box or one row
output = false
```

## Approach

| Way | Time | Space |
|---|---|---|
| Check rows, columns and boxes one after another | O(3 × 81) | O(9) |
| One pass with sets for all 27 groups | O(81) | O(243) |
| One pass with one bit per digit | O(81) | O(27) |

Steps for the best way:

1. Skip a dot.
2. Turn the digit into one bit: `1 << digit`.
3. Find the row, the column and the box.
4. The bit is already set in one of them: return false.
5. Otherwise set it in all three.

## Dry run

Cell at row 4, column 7

| Group | How | Number |
|---|---|---|
| Row | given | 4 |
| Column | given | 7 |
| Box | 4 / 3 × 3 + 7 / 3 | 3 + 2 = 5 |

## Code

```java
class Solution {
    public boolean isValidSudoku(char[][] board) {
        int[] rows = new int[9], cols = new int[9], boxes = new int[9];
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                if (board[r][c] == '.') continue;
                int bit = 1 << (board[r][c] - '0'), box = r / 3 * 3 + c / 3;
                if (((rows[r] | cols[c] | boxes[box]) & bit) != 0) return false;
                rows[r] |= bit;
                cols[c] |= bit;
                boxes[box] |= bit;
            }
        }
        return true;
    }
}
```

```python
class Solution:
    def isValidSudoku(self, board):
        seen = set()
        for r in range(9):
            for c in range(9):
                digit = board[r][c]
                if digit == ".":
                    continue
                marks = {("row", r, digit), ("col", c, digit), ("box", r // 3, c // 3, digit)}
                if marks & seen:
                    return False
                seen |= marks
        return True
```

## Mistakes to avoid

- Treating the dot as a digit.
- Leaving out the brackets in the Java bit check: `!=` is done before `&`.

## Test yourself

### Q: Why is a valid board not always solvable?

The rule only looks for repeats. A cell may still have no digit left that fits.

### Q: How does the Sudoku solver use this?

It keeps the same 27 groups, sets a digit, goes on, and takes it back when it gets stuck.
