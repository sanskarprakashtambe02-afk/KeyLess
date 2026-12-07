import { state } from './state.js';

import { startCamera } from './camera/camera.js';

import {
  initializeFaceTracker,
  detectFace,
} from './face/faceTracker.js';

import {
  initializeHandTracker,
  detectHand,
} from './hand/handTracker.js';

import {
  captureTop,
  captureBottom,
  collectCalibrationSample,
  resetCalibration,
} from './calibration/calibration.js';

import {
  initializeGame,
  startGame,
  stopGame,
} from './game/game.js';

import {
  setText,
  showGame,
  showSetup,
} from './ui/ui.js';

const $ = (id) => document.getElementById(id);

async function boot() {
  initializeGame($('gameCanvas'));

  // Calibration buttons
  $('captureTopButton').addEventListener('click', captureTop);
  $('captureBottomButton').addEventListener('click', captureBottom);

  // Control mode selection
  $('controlModeSelect').addEventListener('change', (event) => {
    if (state.gameStarted) {
      event.target.value = state.controlMode;
      return;
    }

    state.controlMode = event.target.value;

    resetCalibration();

    state.faceDetected = false;
    state.handDetected = false;

    updateTrackingStatus();

    setText(
      'calibrationStatus',
      `Complete TOP and BOTTOM calibration for ${state.controlMode === 'eye' ? 'Eye Control' : 'Finger Control'}.`
    );
  });

  // Start game
  $('startGameButton').addEventListener('click', () => {
    if (!state.calibrationComplete) return;

    startGame();
    showGame();
  });

  // Restart game
  $('restartButton').addEventListener('click', startGame);

  // Recalibrate
  $('recalibrateButton').addEventListener('click', () => {
    stopGame();
    resetCalibration();
    showSetup();
  });

  try {
    // Start webcam
    await startCamera($('webcam'));

    setText('cameraStatus', 'Camera connected ✓');

    // Initialize both tracking models
    await initializeFaceTracker();
    await initializeHandTracker();

    setText('cameraStatus', 'Camera and tracking systems ready ✓');

    track();
  } catch (err) {
    console.error(err);

    setText('cameraStatus', `Camera setup failed: ${err.message}`);

    setText(
      'calibrationStatus',
      'Camera or tracking setup failed. Check the console and reload.'
    );
  }
}

// Detect the selected control
function track() {
  if (state.controlMode === 'eye') {
    detectFace();
  } else if (state.controlMode === 'finger') {
    detectHand();
  }

  updateTrackingStatus();

  // Collect calibration samples
  if (state.calibrationMode) {
    collectCalibrationSample();
  }

  requestAnimationFrame(track);
}

// Update tracking status
function updateTrackingStatus() {
  if (state.controlMode === 'eye') {
    setText(
      'faceStatus',
      state.faceDetected
        ? 'Eye tracking: Face detected ✓'
        : 'Eye tracking: Face not detected'
    );
  } else {
    setText(
      'faceStatus',
      state.handDetected
        ? 'Finger tracking: Hand detected ✓'
        : 'Finger tracking: Hand not detected'
    );
  }
}

boot();