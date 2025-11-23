import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Instruments() {
  return (
    <div className="flex-1 space-y-[7.05px] px-6 py-7">
      <Label className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
        Strategy Name
      </Label>
      <Select>
        <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3]">
          <SelectValue placeholder="Select Instrument" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="option1" className="cursor-pointer">
            Option 1
          </SelectItem>
          <SelectItem value="option2" className="cursor-pointer">
            Option 2
          </SelectItem>
          <SelectItem value="option3" className="cursor-pointer">
            Option 3
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
