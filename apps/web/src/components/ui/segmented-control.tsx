"use client";

import { useId } from "react";
import { CONTROL_SURFACE } from "@/components/ui/control";
import { cn } from "@/lib/utils";

export default function SegmentedControl<Value extends string | number>({
  disabled = false,
  label,
  onValueChange,
  options,
  value,
}: {
  disabled?: boolean;
  label: string;
  onValueChange: (value: Value) => void;
  options: readonly { label: string; value: Value }[];
  value: Value;
}) {
  const groupId = useId();

  return (
    <fieldset
      aria-label={label}
      className={cn(
        CONTROL_SURFACE,
        "relative flex w-full items-center transition-opacity duration-200 ease-out disabled:pointer-events-none disabled:opacity-50"
      )}
      disabled={disabled}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 start-0 rounded-lg border border-border bg-background transition-transform duration-300 ease-out"
        style={{
          width: `${100 / options.length}%`,
          translate: `${options.findIndex((option) => option.value === value) * 100}%`,
        }}
      />
      {options.map((option) => (
        <label
          className="relative flex h-8 min-w-0 flex-1 cursor-pointer select-none items-center justify-center rounded-lg font-medium text-content-subtle text-sm transition-colors duration-200 ease-out has-checked:text-content has-focus-visible:outline-2 has-focus-visible:outline-content has-focus-visible:outline-offset-2 hover-hover:hover:text-content pointer-coarse:h-10"
          key={option.value}
        >
          <input
            checked={option.value === value}
            className="sr-only"
            name={groupId}
            onChange={() => onValueChange(option.value)}
            type="radio"
            value={String(option.value)}
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}
