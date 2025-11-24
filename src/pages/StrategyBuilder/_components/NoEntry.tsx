import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function NoEntry() {
  return (
    <div className="col-span-2">
      <div className="flex gap-[11.01px]">
        <Checkbox
          id="target"
          className="border-primary cursor-pointer border-2"
        />
        <Label
          htmlFor="target"
          className="cursor-pointer text-[10px] leading-normal font-medium text-[#6C6C6C]"
        >
          No Re-Entry/ Execute/ Journey After
        </Label>
      </div>

      <div className="mt-[18px] flex items-center gap-[6.44px]">
        <Select defaultValue="1">
          <SelectTrigger className="border-border w-full rounded-[3px] border-2 bg-[#D3D3D3]">
            <SelectValue placeholder="Select hour" />
          </SelectTrigger>
          <SelectContent>
            {hours.map((hour) => (
              <SelectItem
                key={hour}
                value={hour.toString()}
                className="cursor-pointer"
              >
                {hour}:00
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select defaultValue="1">
          <SelectTrigger className="border-border w-full rounded-[3px] border-2 bg-[#D3D3D3]">
            <SelectValue placeholder="Select hour" />
          </SelectTrigger>
          <SelectContent>
            {minutes.map((minute) => (
              <SelectItem
                key={minute}
                value={minute.toString()}
                className="cursor-pointer"
              >
                {minute}:00
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select defaultValue="AM">
          <SelectTrigger className="border-border w-fit rounded-[3px] border-2 bg-[#D3D3D3]">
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

// make 12 hours time series data
const hours = Array.from({ length: 12 }, (_, i) => i + 1);

// make 60 minutes time series data
const minutes = Array.from({ length: 60 }, (_, i) => i);
