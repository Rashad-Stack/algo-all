import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ControllerRenderProps } from "react-hook-form";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

interface ConfigureLegProps {
  field: ControllerRenderProps<
    StrategyBuilderFormData,
    `configureLeg.${number}.configureLegExpiry`
  >;
}

export default function ConfigureLegExpiry({ field }: ConfigureLegProps) {
  return (
    <Select value={field.value} onValueChange={field.onChange}>
      <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3] bg-[#D3D3D3] text-[#8C8C8C]">
        <SelectValue
          placeholder="Select Expiry"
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
