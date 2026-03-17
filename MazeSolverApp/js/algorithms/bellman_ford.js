// bellman_ford.js — Bellman-Ford Shortest Path on a grid
// All edges have weight 1. Relaxes N-1 times.
// Returns array of animation steps.

function bellmanFord(grid, start, goal) {
  const rows = grid.length, cols = grid[0].length;
  const key = (r, c) => `${r},${c}`;
  const DIRS = [[0,1],[1,0],[0,-1],[-1,0]];

  // Build edge list from walkable cells
  const edges = [];
  const nodes = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 0) {
        nodes.push([r,c]);
        for (const [dr, dc] of DIRS) {
          const nr = r+dr, nc = c+dc;
          if (nr>=0 && nr<rows && nc>=0 && nc<cols && grid[nr][nc]===0) {
            edges.push({from: key(r,c), to: key(nr,nc), w: 1});
          }
        }
      }
    }
  }

  const dist = new Map();
  const pred = new Map();
  for (const [r,c] of nodes) { dist.set(key(r,c), Infinity); pred.set(key(r,c), null); }
  dist.set(key(...start), 0);

  const steps = [];
  const N = nodes.length;

  for (let i = 0; i < N - 1; i++) {
    let updated = false;
    const visited = new Set();
    const frontier = new Set();

    for (const {from, to, w} of edges) {
      if (dist.get(from) !== Infinity && dist.get(from) + w < dist.get(to)) {
        dist.set(to, dist.get(from) + w);
        pred.set(to, from);
        updated = true;
        frontier.add(to);
      }
      if (dist.get(from) !== Infinity) visited.add(from);
    }

    // Only add step every 5 iterations to keep animation manageable
    if (i % 5 === 0 || i === N - 2) {
      steps.push({
        visited: new Set(visited),
        frontier: new Set(frontier),
        path: [],
        description: `Bellman-Ford: Relaxation pass ${i+1}/${N-1}. Propagating shortest distances from source.`
      });
    }

    if (!updated) {
      steps.push({
        visited: new Set(visited),
        frontier: new Set(),
        path: [],
        description: `Bellman-Ford: Converged early at pass ${i+1}! No more relaxations needed.`
      });
      break;
    }
  }

  // Reconstruct path
  const path = [];
  let cur = key(...goal);
  if (dist.get(cur) !== Infinity) {
    while (cur !== null) {
      const [pr, pc] = cur.split(',').map(Number);
      path.unshift([pr, pc]);
      cur = pred.get(cur);
    }
  }

  // Build final visited set
  const finalVisited = new Set();
  for (const [r,c] of nodes) {
    if (dist.get(key(r,c)) !== Infinity) finalVisited.add(key(r,c));
  }

  steps.push({
    visited: finalVisited,
    frontier: new Set(),
    path,
    description: path.length > 0
      ? `Bellman-Ford: Shortest path found! Distance = ${dist.get(key(...goal))} steps.`
      : 'Bellman-Ford: No path found!'
  });

  return steps;
}
