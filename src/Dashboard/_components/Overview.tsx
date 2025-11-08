import Icon from "@/components/Icon";
import { cn, formatNumber } from "@/lib/utils";
import { faker } from "@faker-js/faker";

export default function Overview() {
  return (
    <section>
      <div className="mt-[30px] flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {overview.map((item, index) => (
            <div
              key={index}
              className="bg-card aspect-video rounded-xl border-2 pt-[27px] pr-[17px] pb-6 pl-[25px]"
            >
              <div className="flex justify-between">
                <p className="text-muted-foreground text-sm leading-5 font-medium">
                  {item.title}
                </p>
                {item.up ? (
                  <Icon
                    src="/icons/trending-up.svg"
                    className="size-4 shrink-0"
                  />
                ) : (
                  <Icon
                    src="/icons/trending-down.svg"
                    className="size-4 shrink-0"
                  />
                )}
              </div>
              <h5 className="mt-[15px] text-2xl leading-8 font-bold">
                {formatNumber(item.value)}
              </h5>
              <p className="mt-1 flex items-start">
                {item.up ? (
                  <Icon src="/icons/arrow-up-right.svg" />
                ) : (
                  <Icon src="/icons/arrow-down-right.svg" />
                )}
                <span
                  className={cn(
                    "text-symbol-xs leading-4 font-normal text-[#2FCA58]",
                    { "text-[#F6465D]": !item.up },
                  )}
                >
                  {!item.up && "-"} {formatNumber(item.change.amount)} ({" "}
                  {item.change.percentage} )
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const overview = [
  {
    title: `S&P ${faker.number.float({ min: 200, max: 500 }).toFixed(2)}`,
    value: faker.number.float({ min: 1000, max: 50000 }).toFixed(2),
    change: {
      amount: faker.number.float({ min: 10, max: 100 }).toFixed(2),
      percentage: `${faker.number.int({ min: 0.1, max: 100 })}%`,
      direction: faker.string.fromCharacters(["up", "down"]),
    },
    up: faker.datatype.boolean(),
  },
  {
    title: faker.person.fullName(),
    value: faker.number.float({ min: 1000, max: 50000 }).toFixed(2),
    change: {
      amount: faker.number.float({ min: 10, max: 100 }).toFixed(2),
      percentage: `${faker.number.int({ min: 0.1, max: 100 })}%`,
      direction: faker.string.fromCharacters(["up", "down"]),
    },
    up: faker.datatype.boolean(),
  },
  {
    title: faker.person.fullName(),
    value: faker.number.float({ min: 1000, max: 50000 }).toFixed(2),
    change: {
      amount: faker.number.float({ min: 10, max: 100 }).toFixed(2),
      percentage: `${faker.number.int({ min: 0.1, max: 100 })}%`,
      direction: faker.string.fromCharacters(["up", "down"]),
    },
    up: faker.datatype.boolean(),
  },
  {
    title: faker.person.fullName(),
    value: faker.number.float({ min: 1000, max: 50000 }).toFixed(2),
    change: {
      amount: faker.number.float({ min: 10, max: 100 }).toFixed(2),
      percentage: `${faker.number.int({ min: 0.1, max: 100 })}%`,
      direction: faker.string.fromCharacters(["up", "down"]),
    },
    up: faker.datatype.boolean(),
  },
  {
    title: faker.person.fullName(),
    value: faker.number.float({ min: 1000, max: 50000 }).toFixed(2),
    change: {
      amount: faker.number.float({ min: 10, max: 100 }).toFixed(2),
      percentage: `${faker.number.int({ min: 0.1, max: 100 })}%`,
      direction: faker.string.fromCharacters(["up", "down"]),
    },
    up: faker.datatype.boolean(),
  },
];
