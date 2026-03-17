// app.js — Main application entry point

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('mazeCanvas');
  GridRenderer.init(canvas);
  DrawMode.init(canvas);
  Animator.setSpeed(5);

  let currentLevel = 1;
  let currentAlgo  = 'bfs';
  let solving      = false;
  let customMaze   = false;

  // ── Load a level ──
  function loadLevel(n) {
    Animator.stop();
    solving = false;
    customMaze = false;
    Controls.setSolveState(false);
    Controls.setStepLog('Select an algorithm and press Solve!');
    Controls.setProgress(0, 0);

    const level = LEVELS[n - 1];
    if (!level) return;

    // Deep copy grid so algorithms don't mutate the original
    const gridCopy = level.grid.map(row => [...row]);
    GridRenderer.loadMaze(gridCopy, [...level.start], [...level.goal]);
  }

  // ── Run selected algorithm ──
  function runAlgorithm() {
    if (solving) {
      // Toggle pause/resume
      if (Animator.isPlaying()) {
        Animator.pause();
        document.getElementById('solveBtn').textContent = '▶ Resume';
      } else {
        Animator.play();
        document.getElementById('solveBtn').textContent = '⏸ Pause';
      }
      return;
    }

    const grid  = GridRenderer.getCurrentMaze();
    const start = GridRenderer.getStart();
    const goal  = GridRenderer.getGoal();

    let steps;
    const t0 = performance.now();
    switch (currentAlgo) {
      case 'bfs':           steps = bfs(grid, start, goal); break;
      case 'dfs':           steps = dfs(grid, start, goal); break;
      case 'bellman_ford':  steps = bellmanFord(grid, start, goal); break;
      case 'floyd_warshall':steps = floydWarshall(grid, start, goal); break;
      case 'backtracking':  steps = backtracking(grid, start, goal); break;
      case 'blind_search':  steps = blindSearch(grid, start, goal); break;
      case 'heuristic':     steps = heuristicSearch(grid, start, goal); break;
      default:              steps = bfs(grid, start, goal);
    }
    const elapsed = (performance.now() - t0).toFixed(1);
    Controls.setStepLog(`Algorithm computed ${steps.length} steps in ${elapsed}ms. Animating...`);

    solving = true;
    Controls.setSolveState(true);

    Animator.load(
      steps,
      // onStep
      (step, idx, total) => {
        GridRenderer.setState(step.visited, step.frontier, step.path);
        if (step.description) Controls.setStepLog(step.description);
        Controls.setProgress(idx + 1, total);
      },
      // onDone
      () => {
        solving = false;
        Controls.setSolveState(false);
        document.getElementById('solveBtn').textContent = '▶ Solve';
        Controls.setStepLog('Animation complete! Press Reset to try again.');
      }
    );

    Animator.play();
  }

  // ── Reset ──
  function doReset(clearDraw = false) {
    Animator.stop();
    solving = false;
    Controls.setSolveState(false);
    Controls.setStepLog('Maze reset. Press Solve to run the algorithm.');
    Controls.setProgress(0, 0);

    if (DrawMode.isActive() && !clearDraw) {
      // Just clear the visualization overlay but keep custom walls
      const grid  = GridRenderer.getCurrentMaze();
      const start = GridRenderer.getStart();
      const goal  = GridRenderer.getGoal();
      GridRenderer.loadMaze(grid.map(r => [...r]), [...start], [...goal]);
    } else if (clearDraw) {
      // Full blank grid
      const blank = DrawMode.blankGrid(20, 20);
      GridRenderer.loadMaze(blank, [0,0], [19,19]);
      customMaze = true;
    } else {
      loadLevel(currentLevel);
    }
  }

  // ── Wire Controls ──
  Controls.init({
    solve:            runAlgorithm,
    reset:            doReset,
    levelChange:      (n) => { currentLevel = n; loadLevel(n); },
    algorithmChange:  (a) => { currentAlgo = a; },
    speedChange:      (s) => { Animator.setSpeed(s); },
    drawToggle:       (active) => {
      if (active) {
        // Switch to blank grid for drawing
        const blank = DrawMode.blankGrid(20, 20);
        GridRenderer.loadMaze(blank, [0,0], [19,19]);
        customMaze = true;
        Controls.setStepLog('Draw Mode ON — Click/drag to toggle walls. Right-click also works!');
      } else {
        loadLevel(currentLevel);
        customMaze = false;
      }
    },
    setStart:  () => {},
    setGoal:   () => {},
  });

  // ── Resize handler ──
  window.addEventListener('resize', () => GridRenderer.resize());

  // ── Init with Level 1 ──
  loadLevel(1);
});
