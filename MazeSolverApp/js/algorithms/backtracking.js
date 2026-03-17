// backtracking.js — Recursive Backtracking Maze Solver
// Visualizes path exploration and retreat (backtrack) clearly.
// Returns array of animation steps.

function backtracking(grid, start, goal) {
  const rows = grid.length, cols = grid[0].length;
  const key = (r, c) => `${r},${c}`;
  const DIRS = [[0,1],[1,0],[0,-1],[-1,0]];

  const steps = [];
  const visited = new Set();
  let found = false;
  let finalPath = [];

  function solve(r, c, currentPath) {
    if (found) return;
    const k = key(r, c);
    if (visited.has(k)) return;
    visited.add(k);
    currentPath.push([r, c]);

    steps.push({
      visited: new Set(visited),
      frontier: new Set([k]),
      path: [...currentPath],
      description: `Backtracking: Exploring [${r}, ${c}]. Current path depth: ${currentPath.length}`
    });

    if (r === goal[0] && c === goal[1]) {
      found = true;
      finalPath = [...currentPath];
      steps.push({
        visited: new Set(visited),
        frontier: new Set(),
        path: [...finalPath],
        description: `Backtracking: Goal found! Path length: ${finalPath.length} steps.`
      });
      return;
    }

    for (const [dr, dc] of DIRS) {
      const nr = r + dr, nc = c + dc;
      if (!found && nr >= 0 && nr < rows && nc >= 0 && nc < cols &&
          grid[nr][nc] === 0 && !visited.has(key(nr, nc))) {
        solve(nr, nc, currentPath);
      }
    }

    if (!found) {
      // Backtrack
      currentPath.pop();
      steps.push({
        visited: new Set(visited),
        frontier: new Set(),
        path: [...currentPath],
        description: `Backtracking: Dead end at [${r}, ${c}]. Backtracking to previous cell.`
      });
    }
  }

  solve(start[0], start[1], []);

  if (!found) {
    steps.push({
      visited: new Set(visited),
      frontier: new Set(),
      path: [],
      description: 'Backtracking: No path found after full exploration!'
    });
  }

  return steps;
}
