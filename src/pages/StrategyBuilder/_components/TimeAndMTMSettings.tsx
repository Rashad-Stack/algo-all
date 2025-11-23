import CheckCondition from "./CheckCondition";
import EndTime from "./EndTime";
import Immediate from "./Immediate";
import StartTime from "./StartTime";
import StrategyFeature from "./StrategyFeature";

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
        </div>
        <div className="bg-card col-span-5 rounded-xl border-2"></div>
      </div>
    </section>
  );
}
