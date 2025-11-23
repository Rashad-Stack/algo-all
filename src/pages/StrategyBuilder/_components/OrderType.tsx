import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function OrderType() {
  const [active, setActive] = useState({ MIS: true, CNC: false });

  return (
    <div className="space-y-[7.05px] px-6 py-7">
      <Label className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
        Strategy Name
      </Label>
      <div className="flex items-center overflow-hidden rounded-lg border">
        <button
          className={cn(
            "size-8 flex-1 cursor-pointer text-[9px] leading-[22px] font-normal",
            {
              "bg-primary/30 text-primary": active.MIS,
            },
          )}
          onClick={() => setActive({ MIS: true, CNC: false })}
        >
          MIS
        </button>
        <button
          className={cn(
            "size-8 flex-1 cursor-pointer text-[9px] leading-[22px] font-normal",
            {
              "bg-primary/30 text-primary": active.CNC,
            },
          )}
          onClick={() => setActive({ MIS: false, CNC: true })}
        >
          CNC
        </button>
      </div>
    </div>
  );
}
