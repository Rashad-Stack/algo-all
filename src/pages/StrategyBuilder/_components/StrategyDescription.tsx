import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function StrategyDescription() {
  return (
    <div className="flex-1 space-y-[7.05px] px-6 py-7">
      <Label className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
        Strategy Description
      </Label>
      <Input
        placeholder="Enter a strategy description"
        className="border-2 border-[#D3D3D3] text-[9px] leading-[22px] font-normal"
      />
    </div>
  );
}
