import {
  HandLandmarker,
  FilesetResolver,
} from 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/vision_bundle.mjs';

import { state } from '../state.js';

const WASM = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm';

const MODEL =
  'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

// Index fingertip landmark
const INDEX_FINGER_TIP = 8;

export async function initializeHandTracker() {
  const vision = await FilesetResolver.forVisionTasks(WASM);

  state.handLandmarker = await HandLandmarker.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath: MODEL,
      delegate: 'CPU',
    },
    runningMode: 'VIDEO',
    numHands: 1,
  });
}

export function detectHand() {
  if (
    !state.handLandmarker ||
    !state.video ||
    state.video.readyState < 2
  ) {
    return;
  }

  if (state.video.currentTime === state.handLastVideoTime) return;

  state.handLastVideoTime = state.video.currentTime;

  const result = state.handLandmarker.detectForVideo(
    state.video,
    performance.now()
  );

  const hand = result.landmarks?.[0];

  if (!hand) {
    state.handDetected = false;
    state.fingerY = null;
    return;
  }

  state.handDetected = true;

  // Normalized vertical position of index fingertip (0 = top, 1 = bottom)
  state.fingerY = hand[INDEX_FINGER_TIP].y;
}
