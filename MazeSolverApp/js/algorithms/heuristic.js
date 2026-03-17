// heuristic.js — Heuristic Search: Hill Climbing + Gradient Descent
// Uses Manhattan distance as heuristic h(n).
// Hill Climbing: always moves to neighbor with smallest h(n) — greedy.
// May get stuck at local minima. Falls back to gradient escape if stuck.
// Returns array of animation steps.

function heuristicSearch(grid, start, goal) {
  const rows = grid.length, cols = grid[0].length;
  const key = (r, c) => `${r},${c}`;
  const DIRS = [[0,1],[1,0],[0,-1],[-1,0]];

  const h = (r, c) => Math.abs(r - goal[0]) + Math.abs(c - goal[1]);

  // ── Phase 1: Hill Climbing ──
  const hillSteps = [];
  const hillVisited = new Set();
  const hillCameFrom = new Map();
  let current = [...start];
  let stuck = false;
  let hillPath = [];

  hillCameFrom.set(key(...start), null);
  hillVisited.add(key(...start));

  const MAX_ITER = rows * cols * 2;
  let iter = 0;

  while (iter < MAX_ITER) {
    iter++;
    const [r, c] = current;

    if (r === goal[0] && c === goal[1]) {
      // Reconstruct hill path
      let cur = key(r, c);
      while (cur !== null) {
        const [pr, pc] = cur.split(',').map(Number);
        hillPath.unshift([pr, pc]);
        cur = hillCameFrom.get(cur);
      }
      break;
    }

    // Find best unvisited neighbor (lowest h)
    const neighbors = DIRS
      .map(([dr, dc]) => [r+dr, c+dc])
      .filter(([nr, nc]) =>
        nr >= 0 && nr < rows && nc >= 0 && nc < cols &&
        grid[nr][nc] === 0 && !hillVisited.has(key(nr, nc))
      )
      .sort((a, b) => h(a[0], a[1]) - h(b[0], b[1]));

    if (neighbors.length === 0) {
      stuck = true;
      hillSteps.push({
        visited: new Set(hillVisited),
        frontier: new Set([key(r,c)]),
        path: [],
        description: `Hill Climbing: Stuck at local minimum [${r},${c}]! No better neighbors. h=[${h(r,c)}]`
      });
      break;
    }

    const [nr, nc] = neighbors[0]; // greedy best step
    hillVisited.add(key(nr, nc));
    hillCameFrom.set(key(nr, nc), key(r, c));
    current = [nr, nc];

    hillSteps.push({
      visited: new Set(hillVisited),
      frontier: new Set([key(nr,nc)]),
      path: [],
      description: `Hill Climbing: Moving [${r},${c}]→[${nr},${nc}]. h=${h(nr,nc)} (gradient ↓ toward goal)`
    });
  }

  // Add hill-climbing steps
  const steps = hillSteps.map(s => s);

  if (hillPath.length > 0) {
    steps.push({
      visited: new Set(hillVisited),
      frontier: new Set(),
      path: hillPath,
      description: `Hill Climbing succeeded! Path: ${hillPath.length} steps. (Greedy, not always optimal)`
    });
    return steps;
  }

  // ── Phase 2: Escape via Gradient Descent (BFS-like fallback) ──
  steps.push({
    visited: new Set(hillVisited),
    frontier: new Set(),
    path: [],
    description: 'Gradient Descent: Hill Climbing got stuck. Switching to gradient descent escape with broader search...'
  });

  // Use A*-like admissible heuristic from stuck position
  const open = [];
  const gCost = new Map();
  const fCost = new Map();
  const cameFrom2 = new Map();
  const closed = new Set(hillVisited);

  for (const [r, c] of [[...current]]) {
    const k = key(r, c);
    gCost.set(k, 0);
    fCost.set(k, h(r, c));
    open.push([r, c]);
    cameFrom2.set(k, null);
  }

  while (open.length > 0) {
    open.sort((a, b) => (fCost.get(key(...a)) || Infinity) - (fCost.get(key(...b)) || Infinity));
    const [r, c] = open.shift();
    const k = key(r, c);
    closed.add(k);

    if (r === goal[0] && c === goal[1]) {
      const path = [];
      let cur = k;
      while (cur !== null) {
        const [pr, pc] = cur.split(',').map(Number);
        path.unshift([pr, pc]);
        cur = cameFrom2.get(cur);
      }
      steps.push({
        visited: new Set(closed),
        frontier: new Set(),
        path,
        description: `Gradient Descent: Escape successful! Total path: ${path.length} steps.`
      });
      return steps;
    }

    const frontier = new Set();
    for (const [dr, dc] of DIRS) {
      const nr = r+dr, nc = c+dc;
      const nk = key(nr, nc);
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols &&
          grid[nr][nc] === 0 && !closed.has(nk)) {
        const ng = (gCost.get(k) || 0) + 1;
        if (!gCost.has(nk) || ng < gCost.get(nk)) {
          gCost.set(nk, ng);
          fCost.set(nk, ng + h(nr, nc));
          cameFrom2.set(nk, k);
          open.push([nr, nc]);
          frontier.add(nk);
        }
      }
    }

    steps.push({
      visited: new Set(closed),
      frontier,
      path: [],
      description: `Gradient Descent: f(n)=g+h evaluation at [${r},${c}], h=${h(r,c)}, seeking steepest descent toward goal.`
    });
  }

  steps.push({
    visited: new Set(closed),
    frontier: new Set(),
    path: [],
    description: 'Heuristic Search: No path found!'
  });
  return steps;
}
