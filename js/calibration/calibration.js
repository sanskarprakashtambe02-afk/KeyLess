import { CONFIG } from '../config.js';
import { state } from '../state.js';

const el = (id) => document.getElementById(id);

const msg = (text) => {
  el('calibrationStatus').textContent = text;
};

// Get the current tracking value based on selected mode
function getCurrentValue() {
  if (state.controlMode === 'eye') {
    return state.eyeLevel;
  }

  return state.fingerY;
}

// Check whether the selected tracking target is detected
function isTargetDetected() {
  if (state.controlMode === 'eye') {
    return state.faceDetected;
  }

  return state.handDetected;
}

// Get calibration values for the selected mode
function getCalibrationValues() {
  if (state.controlMode === 'eye') {
    return {
      top: state.topEyeLevel,
      bottom: state.bottomEyeLevel,
      setTop: (value) => (state.topEyeLevel = value),
      setBottom: (value) => (state.bottomEyeLevel = value),
    };
  }

  return {
    top: state.topFingerY,
    bottom: state.bottomFingerY,
    setTop: (value) => (state.topFingerY = value),
    setBottom: (value) => (state.bottomFingerY = value),
  };
}

export function captureTop() {
  if (!isTargetDetected()) {
    return msg(
      state.controlMode === 'eye'
        ? 'Face not detected. Try again.'
        : 'Hand not detected. Show your index finger to the camera.'
    );
  }

  const calibration = getCalibrationValues();

  calibration.setTop(null);
  calibration.setBottom(null);

  state.calibrationComplete = false;

  el('captureBottomButton').disabled = true;
  el('startGameButton').disabled = true;

  el('topStatus').textContent = 'Capturing…';
  el('bottomStatus').textContent = 'Capture TOP first';

  begin('top');
}

export function captureBottom() {
  const calibration = getCalibrationValues();

  if (calibration.top === null) return;

  if (!isTargetDetected()) {
    return msg(
      state.controlMode === 'eye'
        ? 'Face not detected. Try again.'
        : 'Hand not detected. Show your index finger to the camera.'
    );
  }

  el('bottomStatus').textContent = 'Capturing…';

  begin('bottom');
}

function begin(mode) {
  state.calibrationMode = mode;
  state.calibrationSamples = [];

  msg(`Capturing ${mode.toUpperCase()}: hold still.`);
}

export function collectCalibrationSample() {
  if (
    !state.calibrationMode ||
    !isTargetDetected() ||
    getCurrentValue() === null
  ) {
    return;
  }

  state.calibrationSamples.push(getCurrentValue());

  msg(
    `Hold still: ${state.calibrationSamples.length}/${CONFIG.calibrationSamples}`
  );

  if (state.calibrationSamples.length < CONFIG.calibrationSamples) {
    return;
  }

  const avg =
    state.calibrationSamples.reduce((sum, val) => sum + val, 0) /
    state.calibrationSamples.length;

  const mode = state.calibrationMode;
  const calibration = getCalibrationValues();

  state.calibrationMode = null;
  state.calibrationSamples = [];

  // Save TOP position
  if (mode === 'top') {
    calibration.setTop(avg);
    calibration.setBottom(null);

    el('topStatus').textContent = 'Captured ✓';
    el('bottomStatus').textContent = 'Ready';

    el('captureBottomButton').disabled = false;

    return msg('TOP saved. Capture BOTTOM now.');
  }

  // Validate BOTTOM position
  if (avg <= calibration.top + 0.025) {
    el('bottomStatus').textContent = 'Try again';

    return msg(
      'BOTTOM must be lower on screen. Move your selected control further down.'
    );
  }

  // Save BOTTOM position
  calibration.setBottom(avg);
  state.calibrationComplete = true;

  el('bottomStatus').textContent = 'Captured ✓';
  el('startGameButton').disabled = false;

  msg('Calibration complete. Start the game!');
}

export function resetCalibration() {
  Object.assign(state, {
    topEyeLevel: null,
    bottomEyeLevel: null,

    topFingerY: null,
    bottomFingerY: null,

    calibrationMode: null,
    calibrationSamples: [],
    calibrationComplete: false,
  });

  el('captureBottomButton').disabled = true;
  el('startGameButton').disabled = true;

  el('topStatus').textContent = 'Not captured';
  el('bottomStatus').textContent = 'Capture TOP first';

  msg('Complete both captures to unlock the game.');
}

// Get normalized position for the selected control
export function getNormalizedEyeLevel() {
  if (!state.calibrationComplete) {
    return null;
  }

  const calibration = getCalibrationValues();
  const currentValue = getCurrentValue();

  if (
    currentValue === null ||
    calibration.top === null ||
    calibration.bottom === null
  ) {
    return null;
  }

  const normalized =
    (currentValue - calibration.top) /
    (calibration.bottom - calibration.top);

  return Math.max(0, Math.min(1, normalized));
}