import Icon from "@/components/Icon";
import { useState } from "react";
import type { ControllerRenderProps } from "react-hook-form";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

interface QuantityProps {
  field: ControllerRenderProps<
    StrategyBuilderFormData,
    `legs.${number}.adjustments.${number}.quantity`
  >;
}

export default function AdjustmentQty({ field }: QuantityProps) {
  const [value, setValue] = useState<number>(
    field.value ? Number(field.value) : 22000,
  );

  const handleChangeValue = (value: number) => {
    if (value < 1) return;
    setValue(value);
    field.onChange(value);
  };
  return (
    <div className="flex w-fit items-center gap-[7.21px]">
      <button
        type="button"
        className="bg-primary/10 text-primary border-primary grid size-7 cursor-pointer place-items-center rounded-full border"
        onClick={() => handleChangeValue(value - 1)}
      >
        <Icon src="/icons/minus.svg" className="size-4" />
      </button>
      <div className="border-primary/40 w-[73.8486px] rounded-[6px] border px-0.5 py-1.5">
        <p className="text-symbol-xs leading-[22px] font-normal">
          <input
            type="number"
            className="w-full text-center outline-none"
            value={value}
            onChange={(e) => handleChangeValue(Number(e.target.value))}
          />
        </p>
      </div>
      <button
        type="button"
        className="bg-primary/10 text-primary border-primary grid size-7 cursor-pointer place-items-center rounded-full border"
        onClick={() => handleChangeValue(value + 1)}
      >
        <Icon src="/icons/plus.svg" className="size-4" />
      </button>
    </div>
  );
}
