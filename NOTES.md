# Rubik's Cube solver — build notes (2026-12-05)

Bounty: rubiks-cube-solver-01-run-20261206, "Build the best Rubik's Cube
solver, 6 December 2026". Prize $150, top 50 paid (1st $30). Free entry.
Deadline 2026-12-08 00:00 UTC (08:00 Beijing). 0 participants at start.

## Baseline (measured on the kit's practice set, 10 cubes)
- House baseline two-phase 1.0.0, first solution <= 22 moves: score 564,967;
  lengths 21,22,22,22,22,22,22,22,22,21 (avg 21.8); ~4s total.
- Hardest cubes need >1M nodes just for their FIRST solution (i002 1,036,266;
  i007 1,196,750). A small node budget returns null on those cubes (0 points).

## This entry (node-budget search, no `first`)
- 10M nodes/cube: score 653,831; lengths 16,21,20,21,19,20,20,19,20,21
  (avg 19.7); ~13s total. Beats baseline by +88,864.
- 20M nodes/cube: score 658,015 (+4,184 over 10M); ~23s total. Diminishing
  returns and riskier on a slower grader, so 10M was chosen.
- 5M nodes/cube: score ~ (avg 20.1 moves), ~5s. 10M is the better trade.
- 400k nodes/cube: FAILS i002/i003/i007 (null, 0 points) — budget too small
  for the first solution on hard cubes. Lesson: the budget must exceed the
  first-solution node count of the hardest cube (~1.2M) by a wide margin.

## Previous run's lesson
The Nov 29 run's solver scored 666,433 in practice but hit the 60s wall in
the final phase and was rejected. This entry budgets by NODE COUNT (not the
clock, which would be nondeterministic) and finishes in ~13s, leaving large
headroom. Determinism: two executions write identical bytes (node-count
bound, no clock reads).

## Files
- main.ts: my entry point (node-budget driver). cube.mjs / twophase.mjs:
  kit's MIT-licensed baseline modules, included in the repo as the rules
  require (everything the entry runs is in the repository).
