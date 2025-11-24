import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ControllerRenderProps } from "react-hook-form";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

interface TargetReEntryProps {
  field: ControllerRenderProps<StrategyBuilderFormData, "targetReEntry">;
}

export default function TargetReEntry({ field }: TargetReEntryProps) {
  console.log("🚀 ~ TargetReEntry.tsx:17 ~ TargetReEntry ~ field:", field);

  return (
    <div className="flex items-center gap-[6.44px]">
      <Select
        {...field}
        value={field.value.toString().padStart(2, "0")}
        onValueChange={(value) => field.onChange(value)}
      >
        <SelectTrigger className="border-border w-full rounded-[3px] border-2 bg-[#D3D3D3]">
          <SelectValue placeholder="Select hour" />
        </SelectTrigger>
        <SelectContent>
          {hours.map((hour) => (
            <SelectItem
              key={hour}
              value={hour.toString().padStart(2, "0")}
              className="cursor-pointer"
            >
              {hour.toString().padStart(2, "0")}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

// make 12 hours time series data
const hours = Array.from({ length: 12 }, (_, i) => i + 1);
