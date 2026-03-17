// blind_search.js — Blind / Uninformed Random Search
// Visits neighbors in random order without heuristic guidance.
// Returns array of animation steps.

function blindSearch(grid, start, goal) {
  const rows = grid.length, cols = grid[0].length;
  const key = (r, c) => `${r},${c}`;
  const DIRS = [[0,1],[1,0],[0,-1],[-1,0]];

  // Seeded shuffle for deterministic but "random-looking" order
  function shuffleDirs(seed) {
    const d = [...DIRS];
    let s = seed;
    for (let i = d.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) & 0xffffffff;
      const j = Math.abs(s) % (i + 1);
      [d[i], d[j]] = [d[j], d[i]];
    }
    return d;
  }

  const queue = [start];
  const cameFrom = new Map();
  const visited = new Set();
  const steps = [];
  let stepCount = 0;

  cameFrom.set(key(...start), null);
  visited.add(key(...start));

  while (queue.length > 0) {
    const frontier = new Set(queue.map(([r,c]) => key(r,c)));

    steps.push({
      visited: new Set(visited),
      frontier: new Set(frontier),
      path: [],
      description: `Blind Search: Exploring ${visited.size} nodes visited. No heuristic — order is random!`
    });

    // Pick a random (seeded) element from queue
    stepCount++;
    const idx = stepCount % queue.length;
    const [[r, c]] = queue.splice(idx, 1);

    if (r === goal[0] && c === goal[1]) {
      const path = [];
      let cur = key(r, c);
      while (cur !== null) {
        const [pr, pc] = cur.split(',').map(Number);
        path.unshift([pr, pc]);
        cur = cameFrom.get(cur);
      }
      steps.push({
        visited: new Set(visited),
        frontier: new Set(),
        path,
        description: `Blind Search: Goal found! Notice how many more nodes were visited compared to informed search. Path: ${path.length} steps.`
      });
      return steps;
    }

    const dirs = shuffleDirs(stepCount * 31 + r * 7 + c);
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      const nk = key(nr, nc);
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols &&
          grid[nr][nc] === 0 && !visited.has(nk)) {
        visited.add(nk);
        cameFrom.set(nk, key(r, c));
        queue.push([nr, nc]);
      }
    }
  }

  steps.push({
    visited: new Set(visited),
    frontier: new Set(),
    path: [],
    description: 'Blind Search: No path found after exhaustive search!'
  });
  return steps;
}
