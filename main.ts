// Rubik's Cube solver entry for rubiks-cube-solver-01-run-20261206.
//
// Strategy: Herbert Kociemba's two-phase algorithm (cube.mjs / twophase.mjs,
// the kit's MIT-licensed baseline implementation), but instead of stopping at
// the FIRST solution of at most 22 moves (the house baseline's behaviour), keep
// searching for SHORTER solutions until a fixed node budget is spent. Shorter
// solutions score higher: a solution earns 200 + 800 * min(1, par/moves)^2
// points, so every move saved under 22 lifts the score.
//
// Deterministic: the search counts nodes, never the clock, so two executions
// write identical bytes. The node budget is the only knob; it is tuned so ten
// cubes finish well inside the 60-second wall on one CPU, with headroom.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Search nodes spent per cube. Larger finds shorter solutions but takes longer.
// Tuned empirically on the practice set: 10M nodes finds ~19.7-move solutions
// (baseline ~21.8) in ~9s for all ten cubes on this machine, ~18s on a 2x
// slower 1-CPU grader, well inside the 60s wall. 5M nodes gives ~20.1 moves
// in ~5s; 10M is the better trade. Never returns null at this budget: the
// hardest practice cube needs ~1.2M nodes just for its first solution.
const NODES_PER_CUBE = 10000000;

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const { moves } = solve(cube, { maxLength: 22, nodes: NODES_PER_CUBE });
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
