import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ControllerRenderProps } from "react-hook-form";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

interface StrikeCriteriaProps {
  field: ControllerRenderProps<StrategyBuilderFormData, "strikeCriteria">;
}
export default function StrikeCriteria({ field }: StrikeCriteriaProps) {
  // "ITM" | "OTM" | "ATM";
  return (
    <Select value={field.value} onValueChange={field.onChange}>
      <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3] bg-[#D3D3D3] text-[#8C8C8C]">
        <SelectValue
          placeholder="Select Strike Criteria"
          className="placeholder:text-[#8C8C8C]"
        />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="ITM" className="cursor-pointer">
          ITM
        </SelectItem>
        <SelectItem value="OTM" className="cursor-pointer">
          OTM
        </SelectItem>
        <SelectItem value="ATM" className="cursor-pointer">
          ATM
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
