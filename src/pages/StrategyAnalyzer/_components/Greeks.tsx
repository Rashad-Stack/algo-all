import { Switch } from "@/components/ui/switch";

export default function Greeks() {
  return (
    <div className="bg-card mt-1.5 flex items-center gap-7 rounded-[7px] p-4">
      <div className="flex-1">
        <h2 className="text-base leading-normal font-semibold">Greeks</h2>

        <div className="mt-5 flex justify-between">
          <div className="flex items-center gap-[7.86px]">
            <Switch
              checked={false}
              className="h-3 w-7 cursor-pointer data-[state=unchecked]:bg-[#F2F5FF]!"
            />
            <h4>Multiply by Lot Size</h4>
          </div>

          <div className="flex items-center gap-[7.86px]">
            <Switch
              checked={false}
              className="h-3 w-7 cursor-pointer data-[state=unchecked]:bg-[#F2F5FF]!"
            />
            <h4>Multiply by Number of Lots</h4>
          </div>
        </div>

        <ul className="mt-4 space-y-0">
          <li className="flex items-center justify-between">
            <span className="text-sm leading-normal font-medium text-[#565E6C]">
              Delta
            </span>
            <span>6</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-sm leading-normal font-medium text-[#565E6C]">
              Theta
            </span>
            <span>-465</span>
          </li>

          <li className="flex items-center justify-between">
            <span className="text-sm leading-normal font-medium text-[#565E6C]">
              Beta
            </span>
            <span>-465</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-sm leading-normal font-medium text-[#565E6C]">
              Gamma
            </span>
            <span>0.054</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-sm leading-normal font-medium text-[#565E6C]">
              Vega
            </span>
            <span>35</span>
          </li>
        </ul>
      </div>
      <div className="bg-primary/50 h-48 w-1.5 rounded-full" />
    </div>
  );
}
