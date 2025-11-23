import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ExpiryDate() {
  return (
    <div className="mt-10 border-t">
      <div className="flex items-center justify-between">
        <h4 className="mt-[25px] flex items-center gap-[22.52px] text-sm leading-5 font-medium">
          <Icon src="/icons/calendar-days.svg" /> <span>Expiry Date</span>
        </h4>
        <p className="text-[13px] leading-[22px] font-normal">
          Thu, 29 May, 1:00 PM
        </p>
        <div className="flex h-6 w-[152px] items-center justify-center rounded-[14px] bg-[#F7F7F7]">
          <p className="text-[11px] leading-5 font-normal">
            Current Date: Jun 3, 2025
          </p>
        </div>
      </div>

      <div className="mt-9 flex items-center justify-between">
        <div className="flex w-fit items-center gap-[7.21px]">
          <button className="bg-primary/10 text-primary border-primary grid size-7 cursor-pointer place-items-center rounded-full border">
            <Icon src="/icons/chevron-left.svg" className="size-4" />
          </button>
          <div className="border-primary/40 w-[141.359px] rounded-[6px] border px-0.5 py-1.5">
            <p className="text-symbol-xs leading-[22px] font-normal">
              Thu, 29 May, 2025
            </p>
          </div>
          <button className="bg-primary/10 text-primary border-primary grid size-7 cursor-pointer place-items-center rounded-full border">
            <Icon src="/icons/chevron-right.svg" className="size-4" />
          </button>
        </div>

        <div className="flex gap-1.5">
          <Select>
            <SelectTrigger className="border-primary/40 w-fit rounded-[3px]">
              <SelectValue placeholder="hour" />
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

          <Select>
            <SelectTrigger className="border-primary/40 w-fit rounded-[3px]">
              <SelectValue placeholder="minute" />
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

          <Select>
            <SelectTrigger className="border-primary/40 w-fit rounded-[3px]">
              <SelectValue placeholder="AM/PM" />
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

        <div className="flex items-end">
          <Button
            size={"sm"}
            className="rounded-sm text-sm leading-[22px] font-normal text-white"
          >
            Set Time
          </Button>

          <Button
            size={"sm"}
            variant={"link"}
            className="text-primary rounded-sm text-sm leading-[22px] font-normal no-underline"
          >
            Set Time
          </Button>
        </div>
      </div>
    </div>
  );
}

// make 12 hours time series data
const hours = Array.from({ length: 12 }, (_, i) => i + 1);

// make 60 minutes time series data
const minutes = Array.from({ length: 60 }, (_, i) => i);
