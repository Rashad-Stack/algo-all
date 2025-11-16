import Icon from "@/components/Icon";
import useModal from "@/components/Modal/useModal";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { faker } from "@faker-js/faker";
import Limit from "./Limit";
import Paginate from "./Paginate";

export default function DeployedTab() {
  const { open } = useModal();
  return (
    <div>
      <Table className="bg-card rounded-[7px] border-2">
        <TableCaption>A list of your recent invoices.</TableCaption>
        <TableHeader>
          <TableRow className="h-[49px]">
            <TableHead className="text-[15px] font-medium">
              Strategy Name
            </TableHead>
            <TableHead className="text-[15px] font-medium">
              Margin Deployed
            </TableHead>
            <TableHead className="text-[15px] font-medium">
              Strategy Analyzer
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {deployedStrategies.map((strategy, index) => (
            <TableRow
              key={strategy.id}
              className={cn("h-[49px]", {
                "bg-primary/30 border-primary/30 border-2": index % 2 === 0,
              })}
            >
              <TableCell className="text-[15px] font-normal">
                {strategy.name}
              </TableCell>
              <TableCell className="text-[15px] font-normal">
                {strategy.deployed}
              </TableCell>
              <TableCell className="text-[15px] font-normal">
                <Button
                  variant={"link"}
                  className="font-inter text-primary m-0 cursor-pointer p-0 text-[15px] font-normal tracking-[0.45px] underline decoration-solid decoration-auto underline-offset-auto"
                  onClick={() =>
                    open([
                      {
                        modalId: "strategy-analyzer",
                        openId: strategy.id.toString(),
                      },
                    ])
                  }
                >
                  <Icon
                    src="/icons/graph-up.svg"
                    className="h-[15px] w-[17.988px]"
                  />
                  <span> View Analyzer</span>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="mt-7.5 flex flex-wrap justify-end gap-[50px]">
        <Limit />
        <Paginate />
      </div>
    </div>
  );
}

const deployedStrategies = Array.from(
  { length: faker.number.int({ min: 10, max: 20 }) },
  (_, i) => ({
    id: i + 1,
    name: faker.company.name(),
    deployed: faker.finance.amount({ min: 1000, max: 10000, dec: 2 }),
    analyzer: "#",
  }),
);
