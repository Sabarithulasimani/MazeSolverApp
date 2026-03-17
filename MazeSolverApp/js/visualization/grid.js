// grid.js — Canvas-based maze grid renderer

const GridRenderer = (() => {
  let canvas, ctx, maze, cellSize, startPos, goalPos;
  let overlayVisited = new Set();
  let overlayFrontier = new Set();
  let overlayPath = [];
  let drawMode = false;

  function init(canvasEl) {
    canvas = canvasEl;
    ctx = canvas.getContext('2d');
  }

  function loadMaze(mazeGrid, start, goal) {
    maze = mazeGrid;
    startPos = start;
    goalPos = goal;
    overlayVisited = new Set();
    overlayFrontier = new Set();
    overlayPath = [];
    resize();
    draw();
  }

  function resize() {
    if (!maze) return;
    const rows = maze.length;
    const cols = maze[0].length;
    const maxW = canvas.parentElement.clientWidth - 20;
    const maxH = window.innerHeight - 180;
    cellSize = Math.floor(Math.min(maxW / cols, maxH / rows));
    cellSize = Math.max(cellSize, 10);
    canvas.width  = cols * cellSize;
    canvas.height = rows * cellSize;
    draw();
  }

  function key(r, c) { return `${r},${c}`; }

  function draw() {
    if (!maze || !ctx) return;
    const rows = maze.length;
    const cols = maze[0].length;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Build path set for fast lookup
    const pathSet = new Set(overlayPath.map(([r,c]) => key(r,c)));

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const k = key(r, c);
        const x = c * cellSize, y = r * cellSize;
        const s = cellSize, pad = 1;

        let color;
        if (maze[r][c] === 1) {
          color = COLORS.wall;
        } else if (pathSet.has(k)) {
          color = COLORS.finalPath;
        } else if (overlayFrontier.has(k)) {
          color = COLORS.frontier;
        } else if (overlayVisited.has(k)) {
          color = COLORS.visited;
        } else {
          color = COLORS.path;
        }

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(x + pad, y + pad, s - pad*2, s - pad*2, Math.max(2, cellSize * 0.12));
        ctx.fill();
      }
    }

    // Draw start
    drawMarker(startPos[0], startPos[1], COLORS.start, 'S');
    // Draw goal
    drawMarker(goalPos[0], goalPos[1], COLORS.goal, 'G');
  }

  function drawMarker(r, c, color, label) {
    const x = c * cellSize, y = r * cellSize;
    const s = cellSize;

    // Glow
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x + 1, y + 1, s - 2, s - 2, Math.max(3, s * 0.2));
    ctx.fill();
    ctx.shadowBlur = 0;

    // Label
    if (s >= 14) {
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${Math.min(s * 0.5, 16)}px Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x + s / 2, y + s / 2);
    }
  }

  function setState(visited, frontier, path) {
    overlayVisited = visited || new Set();
    overlayFrontier = frontier || new Set();
    overlayPath = path || [];
    draw();
  }

  function getCell(mx, my) {
    const c = Math.floor(mx / cellSize);
    const r = Math.floor(my / cellSize);
    if (!maze || r < 0 || r >= maze.length || c < 0 || c >= maze[0].length) return null;
    return [r, c];
  }

  function toggleWall(r, c) {
    if (!maze) return;
    const [sr, sc] = startPos;
    const [gr, gc] = goalPos;
    if ((r === sr && c === sc) || (r === gr && c === gc)) return;
    maze[r][c] = maze[r][c] === 1 ? 0 : 1;
    draw();
  }

  function getCurrentMaze() { return maze; }
  function getStart() { return startPos; }
  function getGoal() { return goalPos; }
  function getCellSize() { return cellSize; }
  function setStart(r, c) { startPos = [r, c]; draw(); }
  function setGoal(r, c) { goalPos = [r, c]; draw(); }

  return { init, loadMaze, resize, draw, setState, getCell, toggleWall,
           getCurrentMaze, getStart, getGoal, getCellSize, setStart, setGoal };
})();
