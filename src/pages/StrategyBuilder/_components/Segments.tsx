import { cn } from "@/lib/utils";

type OrderTypeField = {
  value: string;
  onChange: (value: "OPT" | "FUT" | string) => void;
};

export default function Segments({ field }: { field: OrderTypeField }) {
  return (
    <div className="flex items-center overflow-hidden rounded-lg border">
      <button
        type="button"
        className={cn(
          "size-8 flex-1 cursor-pointer text-[9px] leading-[22px] font-normal",
          {
            "bg-primary/30 text-primary": field.value === "OPT",
          },
        )}
        onClick={() => field.onChange("OPT")}
      >
        OPT
      </button>
      <button
        type="button"
        className={cn(
          "size-8 flex-1 cursor-pointer text-[9px] leading-[22px] font-normal",
          {
            "bg-primary/30 text-primary": field.value === "FUT",
          },
        )}
        onClick={() => field.onChange("FUT")}
      >
        FUT
      </button>
    </div>
  );
}
