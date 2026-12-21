import { DEFAULT_SIZE, DURATION_VAR, PLAY_STATE_VAR, SIZE_VAR } from "./motion";
import type { SpinnerProps } from "./types";

export function spinnerStyle({
  color,
  duration,
  playState,
  size = DEFAULT_SIZE,
}: SpinnerProps) {
  return {
    [SIZE_VAR]: `${size}px`,
    ...(color === undefined ? null : { color }),
    ...(duration === undefined ? null : { [DURATION_VAR]: `${duration}ms` }),
    ...(playState === undefined ? null : { [PLAY_STATE_VAR]: playState }),
  };
}
