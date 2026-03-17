// draw_mode.js — User maze drawing via canvas click/drag

const DrawMode = (() => {
  let active = false;
  let canvas = null;
  let isPainting = false;
  let mode = 'wall';    // 'wall' | 'start' | 'goal'

  function init(canvasEl) {
    canvas = canvasEl;
    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseup',   () => { isPainting = false; });
    canvas.addEventListener('mouseleave',() => { isPainting = false; });
    canvas.addEventListener('contextmenu', onRightClick);
    canvas.addEventListener('touchstart', onTouch, { passive: false });
    canvas.addEventListener('touchmove',  onTouch, { passive: false });
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width  / rect.width;
    const scaleY = canvas.height / rect.height;
    return [
      (e.clientX - rect.left) * scaleX,
      (e.clientY - rect.top)  * scaleY
    ];
  }

  function onMouseDown(e) {
    if (!active) return;
    isPainting = true;
    const [mx, my] = getPos(e);
    const cell = GridRenderer.getCell(mx, my);
    if (!cell) return;
    const [r, c] = cell;
    if (mode === 'wall')  { GridRenderer.toggleWall(r, c); }
    else if (mode === 'start') { GridRenderer.setStart(r, c); setMode('wall'); updateBtn(); }
    else if (mode === 'goal')  { GridRenderer.setGoal(r, c);  setMode('wall'); updateBtn(); }
  }

  function onMouseMove(e) {
    if (!active || !isPainting || mode !== 'wall') return;
    const [mx, my] = getPos(e);
    const cell = GridRenderer.getCell(mx, my);
    if (!cell) return;
    GridRenderer.toggleWall(cell[0], cell[1]);
  }

  function onRightClick(e) {
    e.preventDefault();
    if (!active) return;
    const [mx, my] = getPos(e);
    const cell = GridRenderer.getCell(mx, my);
    if (!cell) return;
    GridRenderer.toggleWall(cell[0], cell[1]);
  }

  function onTouch(e) {
    e.preventDefault();
    if (!active) return;
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    const mx = (touch.clientX - rect.left) * (canvas.width / rect.width);
    const my = (touch.clientY - rect.top)  * (canvas.height/ rect.height);
    const cell = GridRenderer.getCell(mx, my);
    if (!cell) return;
    GridRenderer.toggleWall(cell[0], cell[1]);
  }

  function setMode(m) { mode = m; }
  function getMode()  { return mode; }
  function isActive() { return active; }

  function toggle() {
    active = !active;
    mode = 'wall';
    canvas.style.cursor = active ? 'crosshair' : 'default';
    return active;
  }

  function updateBtn() {}   // placeholder — overridden by app.js

  // Create a blank editable 20×20 grid
  function blankGrid(rows = 20, cols = 20) {
    return Array.from({length: rows}, () => Array(cols).fill(0));
  }

  return { init, toggle, isActive, setMode, getMode, blankGrid };
})();
