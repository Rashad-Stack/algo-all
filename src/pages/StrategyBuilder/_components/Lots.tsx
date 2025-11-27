import Icon from "@/components/Icon";
import { useState } from "react";
import type { ControllerRenderProps } from "react-hook-form";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

interface LotsProps {
  field: ControllerRenderProps<
    StrategyBuilderFormData,
    `configureLeg.${number}.lots`
  >;
}

export default function Lots({ field }: { field: LotsProps["field"] }) {
  const [lots, setLots] = useState<number>(
    field.value ? Number(field.value) : 22000,
  );

  const handleChangeLots = (value: number) => {
    if (value < 1) return;
    setLots(value);
    field.onChange(value);
  };

  return (
    <div className="flex w-fit items-center gap-[7.21px]">
      <button
        type="button"
        className="bg-primary/10 text-primary border-primary grid size-7 cursor-pointer place-items-center rounded-full border"
        onClick={() => handleChangeLots(lots - 1)}
      >
        <Icon src="/icons/minus.svg" className="size-4" />
      </button>
      <div className="border-primary/40 w-[73.8486px] rounded-[6px] border px-0.5 py-1.5">
        <p className="text-symbol-xs leading-[22px] font-normal">
          <input
            type="number"
            className="w-full text-center outline-none"
            value={lots}
            onChange={(e) => handleChangeLots(Number(e.target.value))}
          />
        </p>
      </div>
      <button
        type="button"
        className="bg-primary/10 text-primary border-primary grid size-7 cursor-pointer place-items-center rounded-full border"
        onClick={() => handleChangeLots(lots + 1)}
      >
        <Icon src="/icons/plus.svg" className="size-4" />
      </button>
    </div>
  );
}
