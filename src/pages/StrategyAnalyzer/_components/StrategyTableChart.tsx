import { columns, strategies } from "./columns";
import Layout from "./Layout";
import StrategyChart from "./StrategyChart";
import StrategyTable from "./StrategyTable";

export default function StrategyTableChart() {
  return (
    <Layout>
      <div className="w-fit">
        <StrategyTable columns={columns} data={strategies} />
      </div>
      <StrategyChart />
    </Layout>
  );
}
