import {
  FaceLandmarker,
  FilesetResolver,
} from 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/vision_bundle.mjs';
import { state } from '../state.js';

const WASM = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm';
const MODEL =
  'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';
const EYES = [159, 145, 386, 374];

export async function initializeFaceTracker() {
  const vision = await FilesetResolver.forVisionTasks(WASM);

  state.faceLandmarker = await FaceLandmarker.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath: MODEL,
      delegate: 'CPU',
    },
    runningMode: 'VIDEO',
    numFaces: 1,
  });
}

export function detectFace() {
  if (!state.faceLandmarker || !state.video || state.video.readyState < 2) {
    return;
  }

  if (state.video.currentTime === state.lastVideoTime) return;
  state.lastVideoTime = state.video.currentTime;

  const result = state.faceLandmarker.detectForVideo(
    state.video,
    performance.now()
  );
  const face = result.faceLandmarks?.[0];

  if (!face) {
    state.faceDetected = false;
    state.eyeLevel = null;
    return;
  }

  state.faceDetected = true;
  state.eyeLevel = EYES.reduce((sum, i) => sum + face[i].y, 0) / EYES.length;
}