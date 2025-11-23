import BeforeExpiryEndDate from "./BeforeExpiryEndDate";
import BeforeExpiryStartDate from "./BeforeExpiryStartDate";
import CheckCondition from "./CheckCondition";
import EndTime from "./EndTime";
import Expiry from "./Expiry";
import Immediate from "./Immediate";
import OverallTarget from "./OverallTarget";
import SLReEntry from "./SLReEntry";
import StartTime from "./StartTime";
import StrategyFeature from "./StrategyFeature";
import TargetReEntry from "./TargetReEntry";
import Type from "./Type";

export default function TimeAndMTMSettings() {
  return (
    <section>
      <div className="mt-1.5 grid grid-cols-12 gap-1.5 px-5">
        <div className="bg-card col-span-7 rounded-xl border-2 p-7">
          <h3 className="text-symbol-xs font-medium">Time Settings</h3>
          <div className="mt-[35px] flex items-end gap-[38.29px]">
            <StrategyFeature />
            <Immediate />
          </div>

          <div className="mt-[25px] flex justify-between">
            <StartTime />
            <EndTime />
            <CheckCondition />
          </div>

          <div className="mt-[24.83px] grid grid-cols-2 gap-[31px]">
            <Expiry />
            <Type />
            <BeforeExpiryStartDate />
            <BeforeExpiryEndDate />
          </div>
        </div>
        <div className="bg-card col-span-5 rounded-xl border-2 p-7">
          <h3 className="text-symbol-xs font-medium">Overall MTM Settings</h3>

          <div className="mt-[35px] flex items-center justify-between gap-[25px]">
            <OverallTarget />
            <TargetReEntry />
            <SLReEntry />
          </div>
        </div>
      </div>
    </section>
  );
}
