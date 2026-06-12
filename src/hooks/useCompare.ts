import { useReducer, useEffect, useRef, useCallback } from "react";
const MAX_FRAMES = 50000;
type PlaybackState = "idle" | "playing" | "paused";
interface CompareState<T1, T2> {
  framesA: T1[];
  framesB: T2[];
  currentFrame: number;
  playback: PlaybackState;
  speed: number;
}
type CompareAction<T1, T2> =
  | { type: "SET_FRAMES"; framesA: T1[]; framesB: T2[] }
  | { type: "PLAY" }
  | { type: "PAUSE" }
  | { type: "TICK"; max: number }
  | { type: "STEP_FORWARD"; max: number }
  | { type: "STEP_BACKWARD" }
  | { type: "JUMP_TO_START" }
  | { type: "JUMP_TO_END"; max: number }
  | { type: "SET_SPEED"; speed: number };
function compareReducer<T1, T2>(
  state: CompareState<T1, T2>,
  action: CompareAction<T1, T2>,
): CompareState<T1, T2> {
  switch (action.type) {
    case "SET_FRAMES":
      return {
        ...state,
        framesA: action.framesA,
        framesB: action.framesB,
        currentFrame: 0,
        playback: "idle",
      };
case "PLAY":
      return state.framesA.length > 0 || state.framesB.length > 0
        ? { ...state, playback: "playing" }
        : state;
case "PAUSE":
      return { ...state, playback: "paused" };
case "TICK": {
      const next = state.currentFrame + 1;
if (next >= action.max - 1) {
        return { ...state, playback: "paused" };
      }
return { ...state, currentFrame: next };
    }
case "STEP_FORWARD":
      return {
        ...state,
        currentFrame: Math.min(state.currentFrame + 1, action.max - 1),
        playback: "paused",
      };
case "STEP_BACKWARD":
      return {
        ...state,
        currentFrame: Math.max(state.currentFrame - 1, 0),
        playback: "paused",
      };
case "JUMP_TO_START":
      return { ...state, currentFrame: 0, playback: "paused" };
case "JUMP_TO_END":
      return { ...state, currentFrame: action.max - 1, playback: "paused" };
case "SET_SPEED":
      return { ...state, speed: action.speed };
default:
      return state;
  }
}
export function useCompare<T1, T2>(
  generatorA: () => Generator<T1>,
  generatorB: () => Generator<T2>,
) {
  const [state, dispatch] = useReducer(compareReducer<T1, T2>, {
    framesA: [] as T1[],
    framesB: [] as T2[],
    currentFrame: 0,
    playback: "idle" as PlaybackState,
    speed: 1,
  });
const speedRef = useRef(state.speed);
const playbackRef = useRef(state.playback);
const framesARef = useRef(state.framesA);
const framesBRef = useRef(state.framesB);
  useEffect(() => {
    speedRef.current = state.speed;
    playbackRef.current = state.playback;
    framesARef.current = state.framesA;
    framesBRef.current = state.framesB;
  });
  useEffect(() => {
    const fa = Array.from(generatorA()).slice(0, MAX_FRAMES);
const fb = Array.from(generatorB()).slice(0, MAX_FRAMES);
    dispatch({ type: "SET_FRAMES", framesA: fa, framesB: fb });
  }, [generatorA, generatorB]);
  useEffect(() => {
    if (playbackRef.current !== "playing")
return;
const maxFrames = Math.max(
      framesARef.current.length,
      framesBRef.current.length,
    );
if (maxFrames === 0)
return;
let lastTime = 0;
let rafId: number;
const tick = (time: number) => {
      if (playbackRef.current !== "playing")
return;
const delay = 200 / speedRef.current;
if (time - lastTime >= delay) {
        lastTime = time;
        dispatch({ type: "TICK", max: maxFrames });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
return () => cancelAnimationFrame(rafId);
  }, [state.playback, state.speed]);
const maxFrames = Math.max(state.framesA.length, state.framesB.length);
const play = useCallback(() => dispatch({ type: "PLAY" }), []);
const pause = useCallback(() => dispatch({ type: "PAUSE" }), []);
const stepForward = useCallback(
    () => dispatch({ type: "STEP_FORWARD", max: maxFrames }),
    [maxFrames],
  );
const stepBackward = useCallback(
    () => dispatch({ type: "STEP_BACKWARD" }),
    [],
  );
const jumpToStart = useCallback(
    () => dispatch({ type: "JUMP_TO_START" }),
    [],
  );
const jumpToEnd = useCallback(
    () => dispatch({ type: "JUMP_TO_END", max: maxFrames }),
    [maxFrames],
  );
const setSpeed = useCallback(
    (speed: number) => dispatch({ type: "SET_SPEED", speed }),
    [],
  );
return {
    framesA: state.framesA,
    framesB: state.framesB,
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
    currentA: (state.framesA[state.currentFrame] ?? null) as T1 | null,
    currentB: (state.framesB[state.currentFrame] ?? null) as T2 | null,
  };
}
