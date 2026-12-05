# Rubik's Cube solver — make.fun bounty rubiks-cube-solver-01-run-20261206

A Rubik's Cube solver that beats make.fun's house baseline (two-phase 1.0.0).

## Strategy

Herbert Kociemba's two-phase algorithm (`cube.mjs` / `twophase.mjs`, the
kit's MIT-licensed baseline implementation). The house baseline stops at the
FIRST solution of at most 22 moves. This entry keeps searching for SHORTER
solutions until a fixed node budget (10,000,000 nodes per cube) is spent, then
returns the shortest one found. Shorter solutions score higher: a solution
earns 200 + 800 * min(1, par/moves)^2 points, so every move saved under 22
lifts the score.

Deterministic: the search counts nodes, never the clock, so two executions
write identical bytes.

## Practice-set results (kit's practice set, 10 cubes)

- Score: **653,831** (baseline: 564,967; +88,864)
- All 10 cubes answered; solution lengths 16–21 moves (baseline: 21–22)
- Runtime: ~13s for all ten cubes on this machine (initTables + search),
  well inside the 60s wall, with headroom for a slower 1-CPU grader.

## Files

- `main.ts` — entry point (this file's strategy; the only code written for
  this entry beyond the kit's baseline modules)
- `cube.mjs` — cubie model, facelet string, 18 moves (kit, MIT)
- `twophase.mjs` — Kociemba two-phase solver (kit, MIT; its `solve()` already
  searches past the first solution until a node budget is spent)
- `LICENSE`, `NOTICE` — the baseline modules' licences
