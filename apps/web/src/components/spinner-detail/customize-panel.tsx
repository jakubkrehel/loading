"use client";

import { ResetIcon } from "@radix-ui/react-icons";
import Button from "@/components/ui/button";
import SegmentedControl from "@/components/ui/segmented-control";
import SliderRow from "@/components/ui/slider-row";
import { SIZES } from "@/lib/customization";
import ColorPickerRow from "./color-picker-row";
import { useCustomization } from "./spinner-customization";

function label(value: string) {
  return value === "ease-in-out"
    ? "Eased"
    : value.charAt(0).toUpperCase() + value.slice(1);
}

export default function CustomizePanel({
  sizeDisabled,
}: {
  sizeDisabled: boolean;
}) {
  const { customization, item, reset, update } = useCustomization();

  return (
    <div className="flex size-full shrink-0 flex-col gap-2 rounded-xl bg-background p-2 @max-lg:mt-1">
      <SegmentedControl
        disabled={sizeDisabled}
        label="Size"
        onValueChange={(size) => update({ size })}
        options={SIZES}
        value={customization.size}
      />
      {item.options?.map(({ prop, values }) => (
        <SegmentedControl
          key={prop}
          label={label(prop)}
          onValueChange={(value) =>
            update({
              options: { ...customization.options, [prop]: value },
            })
          }
          options={values.map((value) => ({ value, label: label(value) }))}
          value={customization.options[prop] ?? values[0]}
        />
      ))}
      <ColorPickerRow
        color={customization.color}
        onChange={(color) => update({ color })}
        onOpacityChange={(opacity) => update({ opacity })}
        opacity={customization.opacity}
      />
      <SliderRow
        format={(value) => `${value}ms`}
        inverted
        label="Speed"
        max={item.speed.max}
        min={item.speed.min}
        onChange={(speedMs) => update({ speedMs })}
        step={10}
        value={customization.speedMs}
      />
      <SliderRow
        format={(value) => `${value}%`}
        label="Opacity"
        max={100}
        min={0}
        onChange={(opacity) => update({ opacity })}
        step={1}
        value={customization.opacity}
      />
      <div className="mt-auto flex justify-center">
        <Button onClick={reset} type="button">
          <ResetIcon className="size-4 shrink-0" />
          Reset
        </Button>
      </div>
    </div>
  );
}
