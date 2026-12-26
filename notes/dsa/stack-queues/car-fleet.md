---
title: Car Fleet
summary: A car that catches up joins the one in front
tags: stack, sorting
after: DSA-12-03-03
link: https://leetcode.com/problems/car-fleet/
added: 2026-12-27
updated: 2026-12-27
---

![Car Fleet: A car that catches up joins the one in front](images/car-fleet-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Sort by position, compare arrival times.
- **Remember:** start with the car closest to the goal.
- **Cost:** O(n log n) time, O(n) space.

## Problem

Cars drive on one lane to `target`. No car can overtake: when it catches up, it drives on as part of that fleet. Return how many fleets arrive. A car that catches up exactly at the goal still counts as one fleet.

```text
target = 12, position = [10, 8, 0, 5, 3], speed = [2, 4, 1, 1, 3]
output = 3
```

## Approach

| Way | Time | Space |
|---|---|---|
| Simulate the drive step by step | slow, depends on the target | O(n) |
| Sort and compare times | O(n log n) | O(n) |

Steps for the best way:

1. Sort the cars, closest to the goal first.
2. Time alone on the road = (target - position) / speed.
3. Longer than the slowest fleet in front: this car starts a new fleet.
4. Otherwise it catches up and joins.

## Dry run

| Car at | Time | Slowest in front | Fleets |
|---|---|---|---|
| 10 | 1 | none | 1 |
| 8 | 1 | 1 | 1, joins |
| 5 | 7 | 1 | 2 |
| 3 | 3 | 7 | 2, joins |
| 0 | 12 | 7 | 3 |

## Code

```java
class Solution {
    public int carFleet(int target, int[] position, int[] speed) {
        Integer[] cars = new Integer[position.length];
        for (int i = 0; i < cars.length; i++) cars[i] = i;
        Arrays.sort(cars, (a, b) -> position[b] - position[a]);
        int fleets = 0;
        double slowest = 0;
        for (int car : cars) {
            double time = (double) (target - position[car]) / speed[car];
            if (time > slowest) {
                fleets++;
                slowest = time;
            }
        }
        return fleets;
    }
}
```

```python
class Solution:
    def carFleet(self, target, position, speed):
        fleets, slowest = 0, 0
        for place, pace in sorted(zip(position, speed), reverse=True):
            time = (target - place) / pace
            if time > slowest:
                fleets += 1
                slowest = time
        return fleets
```

## Mistakes to avoid

- Whole number division for the time in Java.
- Comparing only speeds: a fast car may start too far behind.

## Test yourself

### Q: Where is the stack?

You can push arrival times and remove a car that joins. Only the top is ever needed, so one variable is enough.

### Q: Why is the time of the front car the time of the whole fleet?

Nobody can overtake, so everyone behind slows down to it.
