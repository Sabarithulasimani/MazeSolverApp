// controls.js — DOM event wiring for UI controls

const ALGORITHM_INFO = {
  bfs: {
    name: 'Breadth First Search (BFS)',
    desc: 'Explores all neighbors at the current depth before moving deeper. Guarantees the shortest path in an unweighted graph. Uses a Queue (FIFO).',
    complexity: 'Time: O(V+E) | Space: O(V)',
    color: '#3b82f6'
  },
  dfs: {
    name: 'Depth First Search (DFS)',
    desc: 'Explores as far as possible along a branch before backtracking. Does NOT guarantee shortest path. Uses a Stack (LIFO).',
    complexity: 'Time: O(V+E) | Space: O(V)',
    color: '#8b5cf6'
  },
  bellman_ford: {
    name: 'Bellman-Ford',
    desc: 'Relaxes all edges N-1 times to find shortest paths. Works with negative weights (not needed here, but shown educationally). Slower than BFS for unit-weight grids.',
    complexity: 'Time: O(VE) | Space: O(V)',
    color: '#f59e0b'
  },
  floyd_warshall: {
    name: 'Floyd-Warshall',
    desc: 'Computes ALL-PAIRS shortest paths using dynamic programming. Processes each node as an intermediate vertex. Best for dense graphs.',
    complexity: 'Time: O(V³) | Space: O(V²)',
    color: '#ec4899'
  },
  backtracking: {
    name: 'Backtracking',
    desc: 'Explores a path deeply; when it hits a dead end it backtracks to try another route. Clearly shows the retreat step. Exhaustive but memory-efficient.',
    complexity: 'Time: O(V) | Space: O(depth)',
    color: '#ef4444'
  },
  blind_search: {
    name: 'Blind Search',
    desc: 'Searches without any heuristic or strategy — random neighbor ordering. Shows why uninformed search is inefficient compared to guided algorithms.',
    complexity: 'Time: O(V+E) | Space: O(V)',
    color: '#6b7280'
  },
  heuristic: {
    name: 'Heuristic Search (Hill Climbing + Gradient Descent)',
    desc: 'Hill Climbing greedily follows the neighbor with lowest h(n)=Manhattan distance. May get stuck at local minima. Gradient Descent then escapes using f(n)=g+h evaluation.',
    complexity: 'Time: O(V log V) | Space: O(V)',
    color: '#22c55e'
  }
};

const Controls = (() => {
  let onSolve = null;
  let onReset = null;
  let onLevelChange = null;
  let onAlgorithmChange = null;
  let onSpeedChange = null;
  let onDrawToggle = null;
  let onSetStart = null;
  let onSetGoal = null;

  function init(callbacks) {
    onSolve           = callbacks.solve;
    onReset           = callbacks.reset;
    onLevelChange     = callbacks.levelChange;
    onAlgorithmChange = callbacks.algorithmChange;
    onSpeedChange     = callbacks.speedChange;
    onDrawToggle      = callbacks.drawToggle;
    onSetStart        = callbacks.setStart;
    onSetGoal         = callbacks.setGoal;

    // Populate level select
    const levelSel = document.getElementById('levelSelect');
    for (let i = 1; i <= 40; i++) {
      const opt = document.createElement('option');
      opt.value = i;
      opt.textContent = `Level ${i}`;
      levelSel.appendChild(opt);
    }

    // Populate algorithm select
    const algoSel = document.getElementById('algoSelect');
    for (const [k, v] of Object.entries(ALGORITHM_INFO)) {
      const opt = document.createElement('option');
      opt.value = k;
      opt.textContent = v.name;
      algoSel.appendChild(opt);
    }

    // Events
    document.getElementById('solveBtn').addEventListener('click', () => onSolve && onSolve());
    document.getElementById('resetBtn').addEventListener('click', () => onReset && onReset());
    document.getElementById('stepFwdBtn').addEventListener('click', () => Animator.stepForward());
    document.getElementById('stepBwdBtn').addEventListener('click', () => Animator.stepBack());
    document.getElementById('levelSelect').addEventListener('change', e => onLevelChange && onLevelChange(+e.target.value));
    document.getElementById('algoSelect').addEventListener('change', e => {
      if (onAlgorithmChange) onAlgorithmChange(e.target.value);
      updateAlgoInfo(e.target.value);
    });
    document.getElementById('speedSlider').addEventListener('input', e => {
      const v = +e.target.value;
      document.getElementById('speedVal').textContent = v;
      Animator.setSpeed(v);
      if (onSpeedChange) onSpeedChange(v);
    });
    document.getElementById('drawBtn').addEventListener('click', () => {
      const active = DrawMode.toggle();
      document.getElementById('drawBtn').classList.toggle('active', active);
      document.getElementById('drawControls').style.display = active ? 'flex' : 'none';
      if (onDrawToggle) onDrawToggle(active);
    });
    document.getElementById('setStartBtn').addEventListener('click', () => {
      DrawMode.setMode('start');
      highlightMode('setStartBtn');
    });
    document.getElementById('setGoalBtn').addEventListener('click', () => {
      DrawMode.setMode('goal');
      highlightMode('setGoalBtn');
    });
    document.getElementById('clearDrawBtn').addEventListener('click', () => {
      if (onReset) onReset(true); // true = clear draw
    });

    // Init info panel
    updateAlgoInfo('bfs');
  }

  function highlightMode(btnId) {
    ['setStartBtn','setGoalBtn'].forEach(id => {
      document.getElementById(id).classList.toggle('active', id === btnId);
    });
  }

  function updateAlgoInfo(algo) {
    const info = ALGORITHM_INFO[algo];
    if (!info) return;
    document.getElementById('algoName').textContent = info.name;
    document.getElementById('algoDesc').textContent = info.desc;
    document.getElementById('algoComplexity').textContent = info.complexity;
    document.getElementById('algoBadge').style.background = info.color;
  }

  function setStepLog(text) {
    const el = document.getElementById('stepLog');
    if (el) {
      el.textContent = text;
      el.classList.add('pulse');
      setTimeout(() => el.classList.remove('pulse'), 300);
    }
  }

  function setProgress(current, total) {
    const bar = document.getElementById('progressBar');
    const label = document.getElementById('progressLabel');
    if (bar) bar.style.width = total > 0 ? `${(current/total*100).toFixed(1)}%` : '0%';
    if (label) label.textContent = `Step ${current} / ${total}`;
  }

  function setSolveState(solving) {
    const btn = document.getElementById('solveBtn');
    btn.textContent = solving ? '⏸ Pause' : '▶ Solve';
    btn.classList.toggle('solving', solving);
  }

  function getAlgorithm() { return document.getElementById('algoSelect').value; }
  function getLevel()     { return +document.getElementById('levelSelect').value; }

  return { init, setStepLog, setProgress, setSolveState, getAlgorithm, getLevel, ALGORITHM_INFO };
})();
