import { state } from '../state.js';

export async function startCamera(video) {
  state.video = video;

  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error('Camera requires localhost or HTTPS.');
  }

  const stream = await navigator.mediaDevices.getUserMedia({
    video: { facingMode: 'user' },
    audio: false,
  });

  video.srcObject = stream;
  await video.play();

  return stream;
}