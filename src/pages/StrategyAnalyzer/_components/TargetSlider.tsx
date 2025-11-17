import Icon from "@/components/Icon";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";

export default function TargetSlider() {
  const [value, setValue] = useState<number>(2200);

  return (
    <div className="mt-10 border-t">
      <div className="mx-auto mt-[26px] max-w-[539px]">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Icon src="/icons/target.svg" />
            <span className="ml-2 text-sm font-medium">Target:</span>
          </div>

          <div className="flex items-center gap-[9px]">
            <span className="text-sm leading-[22px] font-normal">0.0%</span>
            <div className="flex items-center gap-1.5">
              <button
                className="bg-primary/30 border-primary/50 grid size-[19px] cursor-pointer place-content-center rounded-full border"
                onClick={() => setValue(value - 1)}
              >
                <Icon src="/icons/minus.svg" />
              </button>
              <input
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                className="border-primary/30 h-8 w-24 rounded-[6px] border px-3 text-sm leading-[22px] font-normal"
              />
              <button
                className="bg-primary/30 border-primary/50 grid size-[19px] cursor-pointer place-content-center rounded-full border"
                onClick={() => setValue(value + 1)}
              >
                <Icon src="/icons/plus.svg" />
              </button>
            </div>
          </div>
        </div>
        <button
          className="text-primary cursor-pointer text-sm leading-[22px] font-medium"
          onClick={() => setValue(2200)}
        >
          Reset
        </button>
        <Slider
          defaultValue={[value]}
          max={10000}
          step={1}
          className="mt-[17px]"
          onValueChange={(val) => setValue(val[0])}
        />
      </div>
    </div>
  );
}
