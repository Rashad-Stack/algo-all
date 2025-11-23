import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Expiry() {
  return (
    <div className="space-y-1.5">
      <Label className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
        Expiry
      </Label>

      <Select defaultValue="weekly">
        <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3] bg-[#D3D3D3] text-[#8C8C8C]">
          <SelectValue
            placeholder="Select Instrument"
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
    </div>
  );
}
