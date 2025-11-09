import { Button } from "@/components/ui/button";
import { faker } from "@faker-js/faker";

export default function Strategies() {
  return (
    <section>
      <div className="mt-[30px] flex flex-1 flex-col gap-4 p-4">
        <h2 className="text-xl">Active Strategies</h2>

        <div className="grid gap-[26px] lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {strategies.map((strategy) => (
            <div
              key={strategy.name}
              className="bg-card relative rounded-xl border border-[#EBEBEA] p-[25px]"
            >
              <span className="absolute top-5 right-5 size-2.5 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,#2FCA58_0%,#2CAC4E_100%)]" />

              <h2 className="line-clamp-1 text-lg leading-7 font-semibold">
                {strategy.name}
              </h2>
              <p className="text-muted-foreground mt-[15px] line-clamp-3 text-sm leading-5 font-normal">
                {strategy.description}
              </p>
              <ul className="mt-4">
                <li className="text-sm leading-5 font-normal">
                  <span>Overall P&L: </span>
                  <span className="text-[#2FCA58]">{strategy.profitLoss}</span>
                </li>

                <li className="text-muted-foreground text-sm leading-5 font-normal">
                  <span>Margin Deployed: </span>
                  <span className="text-foreground">
                    {strategy.marginDeployed}
                  </span>
                </li>
              </ul>

              <Button
                size={"lg"}
                className="text-foreground border-primary mt-[22px] w-full cursor-pointer rounded-[6px] border bg-[#FBDDBC] text-sm leading-[22px] font-normal"
              >
                View Details
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

type Strategy = {
  name: string;
  description: string;
  profitLoss: string;
  marginDeployed: string;
};

const strategies: Strategy[] = Array.from({
  length: faker.number.int({ min: 3, max: 8 }),
}).map(() => {
  const amount = faker.number.int({ min: 500, max: 50000 });
  const percent = faker.number
    .float({ min: 0.5, max: 15, fractionDigits: 2 })
    .toFixed(2);
  const sign = faker.datatype.boolean() ? "+" : "-";

  return {
    name: `${faker.company.name()} Strategy`,
    description: faker.lorem.sentences(2),
    profitLoss: `${sign}$${amount.toLocaleString()} (${percent}%)`,
    marginDeployed: `$${faker.number.int({ min: 1000, max: 100000 }).toLocaleString()}`,
  };
});
