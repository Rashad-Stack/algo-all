import Icon from "@/components/Icon";
import useModal from "@/components/Modal/useModal";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Layout from "./Layout";

export default function StrategySelect() {
  const { open, getParams } = useModal();

  const strategy = getParams("strategy") || "iron-condor";

  const handleSelectStrategy = (value: string) => {
    open([
      {
        modalId: "strategy",
        openId: value,
      },
    ]);
  };

  return (
    <Layout>
      <div className="bg-card w-full rounded-xl p-4 lg:max-w-[450px]">
        <h3 className="mb-4 text-base leading-7 font-semibold">
          Select Strategy
        </h3>

        <Select value={strategy} onValueChange={handleSelectStrategy}>
          <SelectTrigger className="w-full cursor-pointer rounded-[6px] text-sm leading-[22px] font-normal">
            <SelectValue placeholder="Select Strategy" />
          </SelectTrigger>
          <SelectContent className="bg-card">
            <SelectItem value="iron-condor" className="cursor-pointer">
              Iron Condor
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="bg-card flex flex-1 flex-col justify-between gap-4 rounded-[7px] px-[21px] py-[18px] sm:flex-row md:flex-col xl:flex-row">
        <ul className="w-full max-w-sm space-y-1">
          <li className="flex justify-between text-sm font-normal">
            <span className="text-[#565E6C]">Time Value</span>
            <span>352.50</span>
          </li>
          <li className="flex justify-between text-sm font-normal">
            <span className="text-[#565E6C]">Intrinsic Value</span>
            <span>0.00</span>
          </li>
          <li className="flex justify-between text-sm font-normal">
            <span className="flex items-center gap-4 text-[#565E6C]">
              <span> Risk / Reward </span>
              <span className="grid h-5 w-[25.941px] place-items-center rounded-[3px] border-2 border-[#EBEBEA] bg-[#C2C2C2] text-[10px] leading-normal font-normal">
                1/x
              </span>
            </span>
            <span>0.019</span>
          </li>

          <li className="flex justify-between text-sm font-normal">
            <span className="text-[#565E6C]">POP</span>
            <span>10%</span>
          </li>
        </ul>

        <ul className="w-full max-w-sm space-y-1">
          <li className="flex justify-between text-sm leading-normal">
            <span className="flex items-center gap-4">
              <span className="font-bold">Fund & Margins</span>
              <Icon src="/icons/settings.svg" />
            </span>
          </li>
          <li className="flex justify-between text-sm font-normal">
            <span className="text-[#565E6C]">Standalone Funds</span>
            <span>1.49L</span>
          </li>
          <li className="flex justify-between text-sm font-normal">
            <span className="flex items-center gap-4 text-[#565E6C]">
              Standalone Margin
            </span>
            <span>1.49L</span>
          </li>

          <li className="flex justify-between text-sm font-normal">
            <span className="text-[#565E6C]">Margin Available</span>
            <span>10%</span>
          </li>
        </ul>
      </div>
    </Layout>
  );
}
