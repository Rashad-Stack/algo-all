import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ControllerRenderProps } from "react-hook-form";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

interface BeforeExpiryStartDateProps {
  field: ControllerRenderProps<
    StrategyBuilderFormData,
    "beforeExpiryStartDate"
  >;
}

export default function BeforeExpiryStartDate({
  field,
}: BeforeExpiryStartDateProps) {
  return (
    <Select value={field.value} onValueChange={field.onChange}>
      <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3] bg-[#D3D3D3] text-[#8C8C8C]">
        <SelectValue
          placeholder="Select Start Date"
          className="placeholder:text-[#8C8C8C]"
        />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="weekly" className="cursor-pointer">
          Weekly
        </SelectItem>
        <SelectItem value="monthly" className="cursor-pointer">
          Monthly
        </SelectItem>
        <SelectItem value="quarterly" className="cursor-pointer">
          Quarterly
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
