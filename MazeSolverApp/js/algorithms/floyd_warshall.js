// floyd_warshall.js — Floyd-Warshall All-Pairs Shortest Path
// Runs on junction graph derived from the maze to stay performant.
// Returns array of animation steps.

function floydWarshall(grid, start, goal) {
  const rows = grid.length, cols = grid[0].length;
  const key = (r, c) => `${r},${c}`;
  const DIRS = [[0,1],[1,0],[0,-1],[-1,0]];

  // Collect all walkable cells as nodes
  const nodes = [];
  const nodeIndex = new Map();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 0) {
        nodeIndex.set(key(r,c), nodes.length);
        nodes.push([r,c]);
      }
    }
  }

  const N = nodes.length;
  const INF = 1e9;

  // Initialize dist and next matrices
  const dist = Array.from({length: N}, (_, i) => Array.from({length: N}, (_, j) => i === j ? 0 : INF));
  const next = Array.from({length: N}, (_, i) => Array.from({length: N}, (_, j) => i === j ? i : -1));

  // Fill edges (weight 1 between adjacent walkable cells)
  for (let ri = 0; ri < nodes.length; ri++) {
    const [r, c] = nodes[ri];
    for (const [dr, dc] of DIRS) {
      const nr = r+dr, nc = c+dc;
      const nk = key(nr, nc);
      if (nodeIndex.has(nk)) {
        const ni = nodeIndex.get(nk);
        dist[ri][ni] = 1;
        next[ri][ni] = ni;
      }
    }
  }

  const steps = [];
  const startIdx = nodeIndex.get(key(...start));
  const goalIdx  = nodeIndex.get(key(...goal));

  // Floyd-Warshall main loop — sample a step every SAMPLE iterations
  const SAMPLE = Math.max(1, Math.floor(N / 30));

  for (let k = 0; k < N; k++) {
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        if (dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j];
          next[i][j] = next[i][k];
        }
      }
    }

    if (k % SAMPLE === 0) {
      // Visualize which nodes are "reachable" from start so far
      const visited = new Set();
      const frontier = new Set();
      for (let j = 0; j < N; j++) {
        if (dist[startIdx][j] < INF) {
          visited.add(key(...nodes[j]));
        }
      }
      // frontier = nodes whose distance just got updated through k
      frontier.add(key(...nodes[k]));

      steps.push({
        visited: new Set(visited),
        frontier: new Set(frontier),
        path: [],
        description: `Floyd-Warshall: Processing intermediate vertex ${k+1}/${N}. Updating shortest paths through this node.`
      });
    }
  }

  // Reconstruct path from start to goal using next matrix
  const path = [];
  if (startIdx !== undefined && goalIdx !== undefined && next[startIdx][goalIdx] !== -1) {
    let cur = startIdx;
    while (cur !== goalIdx) {
      path.push([...nodes[cur]]);
      cur = next[cur][goalIdx];
      if (!cur && cur !== 0) break;
    }
    path.push([...nodes[goalIdx]]);
  }

  // Final visited: all nodes reachable from start
  const finalVisited = new Set();
  for (let j = 0; j < N; j++) {
    if (dist[startIdx][j] < INF) finalVisited.add(key(...nodes[j]));
  }

  steps.push({
    visited: finalVisited,
    frontier: new Set(),
    path,
    description: path.length > 0
      ? `Floyd-Warshall: Complete! All-pairs shortest paths computed. Path to goal: ${dist[startIdx][goalIdx]} steps.`
      : 'Floyd-Warshall: Complete! No path found to goal.'
  });

  return steps;
}
