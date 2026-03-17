// bfs.js — Breadth First Search
// Returns array of animation steps: { visited, frontier, path }

function bfs(grid, start, goal) {
  const rows = grid.length, cols = grid[0].length;
  const key = (r, c) => `${r},${c}`;
  const queue = [start];
  const cameFrom = new Map();
  const visited = new Set();
  const steps = [];

  cameFrom.set(key(...start), null);
  visited.add(key(...start));

  const DIRS = [[0,1],[1,0],[0,-1],[-1,0]];

  while (queue.length > 0) {
    const frontier = new Set(queue.map(([r,c]) => key(r,c)));
    steps.push({
      visited: new Set(visited),
      frontier: new Set(frontier),
      path: [],
      description: `BFS: Exploring ${queue.length} node(s) in current frontier wave`
    });

    const [r, c] = queue.shift();

    if (r === goal[0] && c === goal[1]) {
      // Reconstruct path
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
        description: `BFS: Goal reached! Shortest path has ${path.length} steps.`
      });
      return steps;
    }

    for (const [dr, dc] of DIRS) {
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
    description: 'BFS: No path found!'
  });
  return steps;
}
