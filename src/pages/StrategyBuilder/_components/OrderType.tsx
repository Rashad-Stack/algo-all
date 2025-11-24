import { cn } from "@/lib/utils";

type OrderTypeField = {
  value: string;
  onChange: (value: "MIS" | "CNC" | string) => void;
};

export default function OrderType({ field }: { field: OrderTypeField }) {
  return (
    <div className="flex items-center overflow-hidden rounded-lg border">
      <button
        type="button"
        className={cn(
          "size-8 flex-1 cursor-pointer text-[9px] leading-[22px] font-normal",
          {
            "bg-primary/30 text-primary": field.value === "MIS",
          },
        )}
        onClick={() => field.onChange("MIS")}
      >
        MIS
      </button>
      <button
        type="button"
        className={cn(
          "size-8 flex-1 cursor-pointer text-[9px] leading-[22px] font-normal",
          {
            "bg-primary/30 text-primary": field.value === "CNC",
          },
        )}
        onClick={() => field.onChange("CNC")}
      >
        CNC
      </button>
    </div>
  );
}
