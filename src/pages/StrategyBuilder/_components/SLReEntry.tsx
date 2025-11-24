import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ControllerRenderProps } from "react-hook-form";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

interface SLReEntryProps {
  field: ControllerRenderProps<StrategyBuilderFormData, "slReEntry">;
}

export default function SLReEntry({ field }: SLReEntryProps) {
  return (
    <div className="flex items-center gap-[6.44px]">
      <Select
        {...field}
        value={field.value}
        onValueChange={(value) => field.onChange(value)}
      >
        <SelectTrigger className="border-border w-full rounded-[3px] border-2 bg-[#D3D3D3]">
          <SelectValue placeholder="Select hour" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="AM" className="cursor-pointer">
            AM
          </SelectItem>

          <SelectItem value="PM" className="cursor-pointer">
            PM
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
