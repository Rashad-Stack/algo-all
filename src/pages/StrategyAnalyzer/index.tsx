import { columns, strategies } from "./_components/columns";
import StrategySelect from "./_components/StrategySelect";
import StrategyTable from "./_components/StrategyTable";
import TopBar from "./_components/TopBar";

export default function StrategyAnalyzer() {
  return (
    <main>
      <TopBar />
      <StrategySelect />
      <StrategyTable columns={columns} data={strategies} />
    </main>
  );
}
