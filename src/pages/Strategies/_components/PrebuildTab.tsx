import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { faker } from "@faker-js/faker";
import Paginate from "./Paginate";

export default function PrebuildTab() {
  return (
    <div>
      <div className="grid gap-[30px] sm:grid-cols-2 lg:grid-cols-3">
        {prebuildStrategies.map((strategy) => (
          <div
            key={strategy.id}
            className="bg-card shrink rounded-[7px] border-2 p-[29px]"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] leading-[22px] font-bold">
                {strategy.strategy_title}
              </h2>
              <Icon src="/icons/ellipse.svg" />
            </div>

            <div className="mt-[31.83px] mb-2.5 flex items-center justify-between">
              <h2 className="text-symbol-xs leading-normal font-semibold">
                MTM Tunables
              </h2>
              <Icon src="/icons/edit.svg" className="size-[15px]" />
            </div>

            <ul className="space-y-4">
              {strategy.mtm_tunables.map((tunable, index) => {
                if (tunable.x && tunable.y) {
                  return (
                    <li
                      key={index}
                      className={cn(
                        "border-primary/10 flex items-center justify-between border-b-2 px-3 py-[7px]",
                        {
                          "bg-primary/30 rounded-[7px] border-transparent":
                            strategy.isFilled,
                        },
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="text-symbol-xs font-medium">
                          Trailing Stop Loss
                        </span>
                        <Switch
                          checked={tunable.enabled}
                          className="h-3 w-7 cursor-pointer"
                        />
                      </span>

                      <span className="text-symbol-xs font-normal">
                        X:{tunable.x} Y: {tunable.y}
                      </span>
                    </li>
                  );
                } else {
                  return (
                    <li
                      key={index}
                      className={cn(
                        "border-primary/10 flex items-center justify-between border-b-2 px-3 py-[7px]",
                        {
                          "bg-primary/30 rounded-[7px] border-transparent":
                            strategy.isFilled,
                        },
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="text-symbol-xs font-medium">
                          Max Stop Loss
                        </span>
                        <Switch
                          className="h-3 w-7 cursor-pointer"
                          checked={tunable.enabled}
                        />
                      </span>

                      <span className="text-symbol-xs font-normal">
                        {tunable.value}
                      </span>
                    </li>
                  );
                }
              })}
            </ul>
            <div className="mt-[24.17px] flex justify-end">
              <Button className="cursor-pointer space-x-2 rounded-[7px] text-[15px] font-normal">
                <Icon src="/icons/startup.svg" className="size-[15px]" />
                <span>Deploy</span>
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-7.5 flex justify-end">
        <Paginate />
      </div>
    </div>
  );
}

const prebuildStrategies = Array.from(
  { length: faker.number.int({ min: 6, max: 12 }) },
  (_, index) => ({
    id: index,
    strategy_title: faker.commerce.productName(),
    isFilled: faker.datatype.boolean(),

    mtm_tunables: [
      {
        label: "Max Stop Loss",
        enabled: faker.datatype.boolean(),
        value: faker.finance.amount({ min: 1, max: 10, dec: 2 }),
      },
      {
        label: "Trailing Stop Loss",
        enabled: faker.datatype.boolean(),
        x: faker.finance.amount({ min: 0.1, max: 5, dec: 2 }),
        y: faker.finance.amount({ min: 0.1, max: 5, dec: 2 }),
      },
      {
        label: "TSL Trigger",
        enabled: faker.datatype.boolean(),
        value: faker.finance.amount({ min: 1, max: 10, dec: 2 }),
      },
      {
        label: "Initial Y",
        enabled: faker.datatype.boolean(),
        value: faker.finance.amount({ min: 1, max: 10, dec: 2 }),
      },
    ],
  }),
);
