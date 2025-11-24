import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import type { ControllerRenderProps } from "react-hook-form";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

interface StartTimeProps {
  field: ControllerRenderProps<StrategyBuilderFormData, "checkConditionTime">;
}

export default function CheckCondition({ field }: StartTimeProps) {
  const [startTime, setStartTime] = useState({
    hours: "01",
    minutes: "01",
    meridiem: "AM",
  });

  const handleChange = (fieldName: string, value: string) => {
    setStartTime((prev) => {
      const updated = { ...prev, [fieldName]: value };
      const timeString = `${updated.hours}:${updated.minutes} ${updated.meridiem}`;
      field.onChange(timeString);
      return updated;
    });
  };

  return (
    <div className="mt-1.5 flex items-center gap-[6.44px]">
      <Select
        value={startTime.hours}
        onValueChange={(value) => handleChange("hours", value)}
      >
        <SelectTrigger className="border-border w-fit rounded-[3px] border-2 bg-[#D3D3D3]">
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

      <Select
        value={startTime.minutes}
        onValueChange={(value) => handleChange("minutes", value)}
      >
        <SelectTrigger className="border-border w-fit rounded-[3px] border-2 bg-[#D3D3D3]">
          <SelectValue placeholder="Select hour" />
        </SelectTrigger>
        <SelectContent>
          {minutes.map((minute) => (
            <SelectItem
              key={minute}
              value={minute.toString().padStart(2, "0")}
              className="cursor-pointer"
            >
              {minute.toString().padStart(2, "0")}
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
  );
}

// make 12 hours time series data
const hours = Array.from({ length: 12 }, (_, i) => i + 1);

// make 60 minutes time series data
const minutes = Array.from({ length: 60 }, (_, i) => i);
