import { cn } from "@/lib/utils";

type OrderTypeField = {
  value: string;
  onChange: (value: "BUY" | "SELL" | string) => void;
};

export default function Positions({ field }: { field: OrderTypeField }) {
  return (
    <div className="flex items-center overflow-hidden rounded-lg border">
      <button
        type="button"
        className={cn(
          "size-8 flex-1 cursor-pointer text-[9px] leading-[22px] font-normal",
          {
            "bg-primary/30 text-primary": field.value === "BUY",
          },
        )}
        onClick={() => field.onChange("BUY")}
      >
        Buy
      </button>
      <button
        type="button"
        className={cn(
          "size-8 flex-1 cursor-pointer text-[9px] leading-[22px] font-normal",
          {
            "bg-primary/30 text-primary": field.value === "SELL",
          },
        )}
        onClick={() => field.onChange("SELL")}
      >
        Sell
      </button>
    </div>
  );
}
