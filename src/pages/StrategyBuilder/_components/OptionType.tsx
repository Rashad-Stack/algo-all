import { cn } from "@/lib/utils";

type OptionTypeField = {
  value: string;
  onChange: (value: "CE" | "PE" | string) => void;
};

export default function OptionType({ field }: { field: OptionTypeField }) {
  return (
    <div className="flex items-center overflow-hidden rounded-lg border">
      <button
        type="button"
        className={cn(
          "size-8 flex-1 cursor-pointer text-[9px] leading-[22px] font-normal",
          {
            "bg-primary/30 text-primary": field.value === "CE",
          },
        )}
        onClick={() => field.onChange("CE")}
      >
        CE
      </button>
      <button
        type="button"
        className={cn(
          "size-8 flex-1 cursor-pointer text-[9px] leading-[22px] font-normal",
          {
            "bg-primary/30 text-primary": field.value === "PE",
          },
        )}
        onClick={() => field.onChange("PE")}
      >
        PE
      </button>
    </div>
  );
}
