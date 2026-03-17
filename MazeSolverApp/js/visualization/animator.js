// animator.js — Step-by-step animation engine

const Animator = (() => {
  let steps = [];
  let currentStep = 0;
  let timerId = null;
  let speed = 5;          // 1–10 scale
  let onStep = null;      // callback(step, index, total)
  let onDone = null;      // callback()
  let playing = false;

  function getDelay() {
    // Speed 1 = 600ms, Speed 10 = 5ms
    return Math.round(600 / Math.pow(speed, 1.3));
  }

  function load(newSteps, stepCallback, doneCallback) {
    stop();
    steps = newSteps;
    currentStep = 0;
    onStep = stepCallback;
    onDone = doneCallback;
  }

  function step() {
    if (currentStep >= steps.length) {
      playing = false;
      if (onDone) onDone();
      return;
    }
    const s = steps[currentStep];
    if (onStep) onStep(s, currentStep, steps.length);
    currentStep++;
    if (playing) {
      timerId = setTimeout(step, getDelay());
    }
  }

  function play() {
    if (playing) return;
    playing = true;
    step();
  }

  function pause() {
    playing = false;
    clearTimeout(timerId);
  }

  function stop() {
    pause();
    steps = [];
    currentStep = 0;
  }

  function stepForward() {
    pause();
    step();
  }

  function stepBack() {
    pause();
    if (currentStep > 1) {
      currentStep -= 2;
      step();
    }
  }

  function setSpeed(s) { speed = Math.max(1, Math.min(10, s)); }
  function isPlaying() { return playing; }
  function getProgress() { return { current: currentStep, total: steps.length }; }
  function reset() { stop(); }

  return { load, play, pause, stop, stepForward, stepBack, setSpeed, isPlaying, getProgress, reset };
})();
