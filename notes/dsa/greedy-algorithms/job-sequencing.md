---
title: Job Sequencing
summary: Best paid jobs first, each as late as it can be
tags: greedy, sorting, union find
problem: DSA-10-02-02
added: 2026-12-27
updated: 2026-12-27
---

![Job Sequencing: Best paid jobs first, each as late as it can be](images/job-sequencing-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Sort by profit, fill the latest free day.
- **Remember:** working late keeps the early days free.
- **Cost:** O(n log n) time, O(d) space for the latest deadline d.

## Problem

Each job takes one day, has a deadline and pays only when it is done in time. You can do one job a day. Return how many jobs you do and the largest total profit.

```text
[id, deadline, profit]
[1, 4, 20], [2, 1, 10], [3, 1, 40], [4, 1, 30]
output = [2, 60]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Try every order | O(n!) | O(n) |
| Look for the latest free day in a list | O(n log n + n × d) | O(d) |
| Find the free day with union find | O(n log n) | O(d) |

Steps for the best way:

1. Sort the jobs by profit, highest first.
2. For each job, find the latest free day up to its deadline.
3. There is one: take the job and mark the day.
4. Union find: a used day points to the day before it.
5. Day 0 means no free day is left.

## Dry run

| Job | Deadline | Profit | Day | Total |
|---|---|---|---|---|
| 3 | 1 | 40 | 1 | 40 |
| 4 | 1 | 30 | none | 40 |
| 1 | 4 | 20 | 4 | 60 |
| 2 | 1 | 10 | none | 60 |

## Code

```java
class Solution {
    public int[] JobScheduling(int[][] jobs) {
        Arrays.sort(jobs, (a, b) -> b[2] - a[2]);
        int last = 0;
        for (int[] job : jobs) last = Math.max(last, job[1]);
        int[] free = new int[last + 1];
        for (int day = 0; day <= last; day++) free[day] = day;
        int count = 0, profit = 0;
        for (int[] job : jobs) {
            int day = find(free, job[1]);
            if (day == 0) continue;
            free[day] = day - 1;
            count++;
            profit += job[2];
        }
        return new int[] {count, profit};
    }

    private int find(int[] free, int day) {
        while (free[day] != day) {
            free[day] = free[free[day]];
            day = free[day];
        }
        return day;
    }
}
```

```python
class Solution:
    def JobScheduling(self, jobs):
        free = list(range(max(job[1] for job in jobs) + 1))
        def find(day):
            while free[day] != day:
                free[day] = free[free[day]]
                day = free[day]
            return day
        count = profit = 0
        for _, deadline, pay in sorted(jobs, key=lambda job: -job[2]):
            day = find(deadline)
            if day:
                free[day] = day - 1
                count += 1
                profit += pay
        return [count, profit]
```

## Mistakes to avoid

- Doing a job as early as possible: it may block a day that another job needs.
- Sorting by deadline alone.

## Test yourself

### Q: Why is it safe to take the best paid job first?

If a best plan leaves it out, swap it in for the job on that day. The profit does not go down.

### Q: What does the heap way do?

Sort by deadline, add each job to a min heap of profits, and remove the smallest when there are more jobs than days.
