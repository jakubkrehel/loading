"use client";

import { Slider } from "@base-ui/react/slider";
import {
  CONTROL_SURFACE,
  ControlLabel,
  ControlValue,
} from "@/components/ui/control";
import { cn } from "@/lib/utils";

const FOCUS_RING =
  "has-focus-visible:outline-2 has-focus-visible:outline-content has-focus-visible:outline-offset-2";

const TICKS = Array.from({ length: 9 }, (_, index) => index);

export default function SliderRow({
  format,
  inverted = false,
  label,
  max,
  min,
  onChange,
  step,
  value,
}: {
  format: (value: number) => string;
  inverted?: boolean;
  label: string;
  max: number;
  min: number;
  onChange: (value: number) => void;
  step: number;
  value: number;
}) {
  const position = (amount: number) => (inverted ? max + min - amount : amount);

  return (
    <Slider.Root
      className={cn("group relative rounded-lg", FOCUS_RING)}
      max={max}
      min={min}
      onValueChange={(next) => onChange(position(next))}
      step={step}
      thumbAlignment="edge"
      value={position(value)}
    >
      <Slider.Control
        className={cn(
          CONTROL_SURFACE,
          "relative w-full cursor-ew-resize touch-pan-y overflow-hidden"
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-around opacity-0 transition-opacity duration-200 ease-out hover-hover:group-hover:opacity-100 group-data-dragging:opacity-100 motion-reduce:transition-none"
        >
          {TICKS.map((tick) => (
            <span className="h-1.75 w-px rounded-full bg-border" key={tick} />
          ))}
        </span>
        <Slider.Indicator className="absolute inset-y-0 bg-background" />
        <Slider.Thumb
          aria-label={label}
          className="z-10 h-4 w-0.75 outline-none"
          getAriaValueText={(_formatted, raw) => format(position(raw))}
        >
          <span
            aria-hidden="true"
            className="block size-full scale-[0.8] rounded-full bg-content-subtle opacity-0 transition-[opacity,scale] duration-300 ease-out motion-reduce:transition-none group-data-dragging:scale-100 group-data-dragging:opacity-50"
          />
        </Slider.Thumb>
        <span className="pointer-events-none absolute inset-y-0 inset-s-2 z-20 flex items-center">
          <ControlLabel>{label}</ControlLabel>
        </span>
        <ControlValue className="pointer-events-none absolute inset-y-0 inset-e-2 z-20 flex items-center">
          {format(value)}
        </ControlValue>
      </Slider.Control>
    </Slider.Root>
  );
}
