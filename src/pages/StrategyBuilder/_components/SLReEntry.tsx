import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SLReEntry() {
  return (
    <div className="flex-1">
      <div className="flex gap-[11.01px]">
        <Checkbox
          id="target"
          className="border-primary cursor-pointer border-2"
        />
        <Label
          htmlFor="target"
          className="cursor-pointer text-[10px] leading-normal font-medium text-[#6C6C6C]"
        >
          Target Re-entry
        </Label>
      </div>

      <div className="mt-[18px] flex items-center gap-[6.44px]">
        <Select defaultValue="AM">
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
    </div>
  );
}
