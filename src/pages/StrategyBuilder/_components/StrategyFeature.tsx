import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function StrategyFeature() {
  const [active, setActive] = useState({ INTRADAY: true, POSITIONAL: false });
  return (
    <div className="max-w-xs flex-1 space-y-[7.05px]">
      <Label className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
        Strategy Feature
      </Label>
      <div className="flex items-center overflow-hidden rounded-lg border">
        <button
          className={cn(
            "size-8 flex-1 cursor-pointer text-[9px] leading-[22px] font-normal",
            {
              "bg-primary/30 text-primary": active.INTRADAY,
            },
          )}
          onClick={() => setActive({ INTRADAY: true, POSITIONAL: false })}
        >
          Intraday
        </button>
        <button
          className={cn(
            "size-8 flex-1 cursor-pointer text-[9px] leading-[22px] font-normal",
            {
              "bg-primary/30 text-primary": active.POSITIONAL,
            },
          )}
          onClick={() => setActive({ INTRADAY: false, POSITIONAL: true })}
        >
          Positional
        </button>
      </div>
    </div>
  );
}
