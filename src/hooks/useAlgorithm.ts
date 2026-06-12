import { useReducer, useEffect, useRef, useCallback } from "react";
const MAX_FRAMES = 50000;
type PlaybackState = "idle" | "playing" | "paused";
interface AlgoState {
  frames: unknown[];
  currentFrame: number;
  playback: PlaybackState;
  speed: number;
}
type AlgoAction =
  | { type: "GENERATE_FRAMES"; frames: unknown[] }
  | { type: "STEP_FORWARD" }
  | { type: "STEP_BACKWARD" }
  | { type: "PLAY" }
  | { type: "PAUSE" }
  | { type: "SET_SPEED"; speed: number }
  | { type: "JUMP_TO_START" }
  | { type: "JUMP_TO_END" }
  | { type: "TICK" };
function algoReducer(state: AlgoState, action: AlgoAction): AlgoState {
  switch (action.type) {
    case "GENERATE_FRAMES":
      return {
        ...state,
        frames: action.frames,
        currentFrame: 0,
        playback: "idle",
      };
case "STEP_FORWARD":
      return {
        ...state,
        currentFrame: Math.min(state.currentFrame + 1, state.frames.length - 1),
        playback: "paused",
      };
case "STEP_BACKWARD":
      return {
        ...state,
        currentFrame: Math.max(state.currentFrame - 1, 0),
        playback: "paused",
      };
case "PLAY":
      return state.frames.length > 0
        ? { ...state, playback: "playing" }
        : state;
case "PAUSE":
      return { ...state, playback: "paused" };
case "SET_SPEED":
      return { ...state, speed: action.speed };
case "JUMP_TO_START":
      return { ...state, currentFrame: 0, playback: "paused" };
case "JUMP_TO_END":
      return {
        ...state,
        currentFrame: state.frames.length - 1,
        playback: "paused",
      };
case "TICK": {
      const next = state.currentFrame + 1;
if (next >= state.frames.length) {
        return { ...state, playback: "paused" };
      }
return { ...state, currentFrame: next };
    }
default:
      return state;
  }
}
const initialState: AlgoState = {
  frames: [],
  currentFrame: 0,
  playback: "idle",
  speed: 1,
};
export function useAlgorithm<T>(generator: () => Generator<T>) {
  const [state, dispatch] = useReducer(algoReducer, initialState);
const framesRef = useRef(state.frames);
const speedRef = useRef(state.speed);
const playbackRef = useRef(state.playback);
  useEffect(() => {
    framesRef.current = state.frames;
    speedRef.current = state.speed;
    playbackRef.current = state.playback;
  });
  useEffect(() => {
    const frames = Array.from(generator()).slice(0, MAX_FRAMES);
    dispatch({ type: "GENERATE_FRAMES", frames });
  }, [generator]);
  useEffect(() => {
    if (playbackRef.current !== "playing")
return;
if (framesRef.current.length === 0)
return;
let lastTime = 0;
let rafId: number;
const tick = (time: number) => {
      if (playbackRef.current !== "playing")
return;
const delay = 200 / speedRef.current;
if (time - lastTime >= delay) {
        lastTime = time;
        dispatch({ type: "TICK" });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
return () => cancelAnimationFrame(rafId);
  }, [state.playback, state.speed]);
const play = useCallback(() => dispatch({ type: "PLAY" }), []);
const pause = useCallback(() => dispatch({ type: "PAUSE" }), []);
const stepForward = useCallback(() => dispatch({ type: "STEP_FORWARD" }), []);
const stepBackward = useCallback(
    () => dispatch({ type: "STEP_BACKWARD" }),
    [],
  );
const jumpToStart = useCallback(
    () => dispatch({ type: "JUMP_TO_START" }),
    [],
  );
const jumpToEnd = useCallback(() => dispatch({ type: "JUMP_TO_END" }), []);
const setSpeed = useCallback(
    (speed: number) => dispatch({ type: "SET_SPEED", speed }),
    [],
  );
const typedFrames = state.frames as T[];
const currentState = (typedFrames[state.currentFrame] ?? null) as T | null;
return {
    frames: typedFrames,
    currentFrame: state.currentFrame,
    playback: state.playback,
    speed: state.speed,
    play,
    pause,
    stepForward,
    stepBackward,
    jumpToStart,
    jumpToEnd,
    setSpeed,
    currentState,
  };
}
