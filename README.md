# Rubik's Cube Solver v3.3

[![make.fun](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node-22-green.svg)](https://nodejs.org/)

Kociemba two-phase Rubik's Cube solver in WebAssembly for make.fun's "Build the best Rubik's Cube solver, 29 November 2026" bounty. `main.ts` loads `core.wasm`, reads `/input/<id>/cube.txt`, writes the shortest solution found to `/output/<id>/solution.txt`. Deterministic (node-count budgets only): symmetry-reduced exact heuristic, left-mult G1-sandwich tails, depth-major Pass 4 with d1=13. Practice 835,615 (avg 16.5 moves).
