import Instruments from "./Instruments";
import OrderType from "./OrderType";
import StrategyDescription from "./StrategyDescription";
import StrategyName from "./StrategyName";
import Underlying from "./Underlying";

export default function TopBar() {
  return (
    <section>
      <div className="px-5">
        <h4 className="text-[15px] leading-normal font-medium text-[#6C6C6C]">
          Create your new custom strategy
        </h4>

        <div className="bg-card mt-[22px] flex rounded-xl border-2">
          <StrategyName />
          <StrategyDescription />
          <OrderType />
          <Instruments />
          <Underlying />
        </div>
      </div>
    </section>
  );
}
