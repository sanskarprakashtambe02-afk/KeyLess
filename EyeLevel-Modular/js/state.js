export const state = {
  // Canvas
  canvas: null,
  ctx: null,

  // Webcam
  video: null,

  // Face tracking
  faceLandmarker: null,
  faceDetected: false,
  eyeLevel: null,
  lastVideoTime: -1,

  // Hand tracking
  handLandmarker: null,
  handDetected: false,
  fingerY: null,
  handLastVideoTime: -1,

  // Control mode
  controlMode: 'eye',

  // Eye calibration
  topEyeLevel: null,
  bottomEyeLevel: null,

  // Finger calibration
  topFingerY: null,
  bottomFingerY: null,

  // Shared calibration
  calibrationMode: null,
  calibrationSamples: [],
  calibrationComplete: false,

  // Game
  gameStarted: false,
  gameOver: false,
  score: 0,
  ballY: 250,
  targetBallY: 250,
  obstacles: [],
  wallSpeed: 200,
  spawnInterval: 2,
  spawnTimer: 0,
  lastFrameTime: 0,
};
