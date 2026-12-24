'use client'
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Camera, Hand, X } from 'lucide-react';

// SCROLL SPEED CONFIGURATION (adjust this value)
const SCROLL_SPEED = 8; // pixels per frame (1-20 recommended)

// MediaPipe types
interface HandLandmark {
  x: number;
  y: number;
  z: number;
}

interface HandResults {
  image: HTMLVideoElement;
  multiHandLandmarks?: HandLandmark[][];
}

interface HandsConfig {
  locateFile: (file: string) => string;
}

interface HandsInstance {
  setOptions: (options: {
    maxNumHands: number;
    modelComplexity: number;
    minDetectionConfidence: number;
    minTrackingConfidence: number;
  }) => void;
  onResults: (callback: (results: HandResults) => void) => void;
  send: (data: { image: HTMLVideoElement }) => Promise<void>;
  close: () => void;
}

declare global {
  interface Window {
    Hands?: new (config: HandsConfig) => HandsInstance;
  }
}

// The hand detection software. It is loaded only after somebody asks for it.
const HANDS_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240';

const loadHands = () =>
  new Promise<void>((resolve, reject) => {
    if (window.Hands) return resolve();
    const script = document.createElement('script');
    script.src = `${HANDS_URL}/hands.js`;
    script.crossOrigin = 'anonymous';
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      reject(new Error('The hand detection could not be loaded'));
    };
    document.head.appendChild(script);
  });

const explain = (error: unknown) => {
  const name = error instanceof DOMException ? error.name : '';
  if (name === 'NotAllowedError') {
    return 'Your browser did not allow the camera. You can allow it in the browser’s settings for this page.';
  }
  if (name === 'NotFoundError') return 'No camera was found.';
  if (name === 'NotReadableError') return 'Another program is using the camera.';
  return 'The hand gestures could not be started. Please check your internet connection and try again.';
};

const HandGestureScroll2: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<'off' | 'asking' | 'starting' | 'on'>('off');
  const [problem, setProblem] = useState('');
  const stopRef = useRef<(() => void) | null>(null);

  const detectGesture = (landmarks: HandLandmark[]) => {
    if (!landmarks || landmarks.length === 0) return 'None';

    // Get key landmark points
    const indexTip = landmarks[8];
    const indexPip = landmarks[6];
    const middleTip = landmarks[12];
    const middlePip = landmarks[10];
    const ringTip = landmarks[16];
    const ringPip = landmarks[14];
    const pinkyTip = landmarks[20];
    const pinkyPip = landmarks[18];

    // Calculate finger states
    const indexExtended = indexTip.y < indexPip.y - 0.05;
    const middleClosed = middleTip.y > middlePip.y;
    const ringClosed = ringTip.y > ringPip.y;
    const pinkyClosed = pinkyTip.y > pinkyPip.y;

    // All fingers closed (fist)
    const allFingersClosed = 
      indexTip.y > indexPip.y &&
      middleClosed &&
      ringClosed &&
      pinkyClosed;

    if (allFingersClosed) {
      return 'Fist';
    }

    // Index finger up, others down
    if (indexExtended && middleClosed && ringClosed && pinkyClosed) {
      return 'Index';
    }

    return 'None';
  };

  const stop = () => {
    stopRef.current?.();
    stopRef.current = null;
    setState('off');
  };

  const start = async () => {
    setState('starting');
    setProblem('');
    const video = videoRef.current!;
    let stream: MediaStream | undefined;
    let hands: HandsInstance | undefined;
    let stopped = false;

    const stopAll = () => {
      stopped = true;
      stream?.getTracks().forEach((track) => track.stop());
      video.srcObject = null;
      hands?.close();
    };
    stopRef.current = stopAll;

    try {
      if (!navigator.mediaDevices) throw new DOMException('No camera', 'NotFoundError');
      stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: 'user' },
      });
      if (stopped) return stopAll();
      await loadHands();
      if (stopped) return stopAll();

      hands = new window.Hands!({ locateFile: (file) => `${HANDS_URL}/${file}` });
      hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.7
      });
      hands.onResults((results) => {
        const landmarks = results.multiHandLandmarks?.[0];
        if (!landmarks) return;
        const gesture = detectGesture(landmarks);
        // 'instant': the page's own smooth scrolling is too slow for small steps
        if (gesture === 'Index') window.scrollBy({ top: -SCROLL_SPEED, behavior: 'instant' });
        if (gesture === 'Fist') window.scrollBy({ top: SCROLL_SPEED, behavior: 'instant' });
      });

      video.srcObject = stream;
      await video.play();
      // The first picture loads the rest of the software, so problems show up here.
      await hands.send({ image: video });
      if (stopped) return stopAll();

      const detector = hands;
      const nextFrame = async () => {
        if (stopped) return;
        try {
          await detector.send({ image: video });
          requestAnimationFrame(nextFrame);
        } catch (error) {
          if (stopped) return;
          stop();
          setProblem(explain(error));
        }
      };
      requestAnimationFrame(nextFrame);
      setState('on');
    } catch (error) {
      if (stopped) return;
      stop();
      setProblem(explain(error));
    }
  };

  // Turn the camera off when the page goes away
  useEffect(() => () => stopRef.current?.(), []);

  useEffect(() => {
    if (state !== 'asking') return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setState('off');
    };
    const button = buttonRef.current;
    const page = document.getElementById('top');
    window.addEventListener('keydown', onKeyDown);
    // The Tab key must not wander to the page behind the question.
    page?.setAttribute('inert', '');
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      page?.removeAttribute('inert');
      button?.focus({ preventScroll: true });
    };
  }, [state]);

  return (
    <>
      {/* Hidden video element */}
      <video
        ref={videoRef}
        className="hidden"
        muted
        playsInline
      />

      {/* The button that starts and stops it */}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (state === 'off' ? setState('asking') : stop())}
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-[#2c3e50] shadow-lg transition hover:bg-[#EAE8E5]"
      >
        <Hand className="h-5 w-5" />
        {state === 'on' && 'Turn camera off'}
        {state === 'starting' && 'Starting… (cancel)'}
        {(state === 'off' || state === 'asking') && (
          <span className="max-sm:sr-only">Hand gestures</span>
        )}
      </button>

      {/* What it does, before the browser asks for the camera */}
      {state === 'asking' && createPortal(
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gestures-title"
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-full overflow-auto p-8 relative"
          >
            <button
              onClick={() => setState('off')}
              aria-label="Close"
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="bg-[#EAE8E5] rounded-full p-4 mb-4">
                <Camera className="w-12 h-12 text-[#a8743a]" />
              </div>

              <h2 id="gestures-title" className="text-2xl font-bold text-gray-800 mb-2">
                Scroll with your hand
              </h2>

              <p className="text-gray-600 mb-6">
                Your camera sees your hand and moves the page. The picture stays
                on your device: it is not recorded and not sent anywhere.
              </p>

              <div className="bg-[#F5F1EB] rounded-lg p-4 mb-6 w-full text-left">
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-lg">☝️</span>
                    <span>Index finger up = Scroll up</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-lg">✊</span>
                    <span>Closed fist = Scroll down</span>
                  </li>
                </ul>
              </div>

              <div className="flex gap-3 w-full">
                <button
                  onClick={() => setState('off')}
                  className="flex-1 px-4 py-3 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                >
                  Not now
                </button>
                <button
                  autoFocus
                  onClick={start}
                  className="flex-1 px-4 py-3 bg-[#2c3e50] text-white rounded-lg font-semibold hover:opacity-90 transition"
                >
                  Turn on camera
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* What went wrong */}
      {problem && (
        <div
          role="alert"
          className="fixed bottom-20 right-4 left-4 sm:left-auto bg-white rounded-lg shadow-lg p-4 sm:max-w-sm z-40 flex items-start gap-3 text-sm text-gray-800"
        >
          <p className="flex-1">{problem}</p>
          <button
            onClick={() => setProblem('')}
            aria-label="Close message"
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}
    </>
  );
};

export default HandGestureScroll2;
