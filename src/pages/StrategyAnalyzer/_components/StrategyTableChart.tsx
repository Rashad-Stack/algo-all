import { columns, strategies } from "./columns";
import Greeks from "./Greeks";
import Layout from "./Layout";
import StandardDeviation from "./StandardDeviation";
import StrategyChart from "./StrategyChart";
import StrategyTable from "./StrategyTable";

export default function StrategyTableChart() {
  return (
    <Layout>
      <div className="w-fit">
        <StrategyTable columns={columns} data={strategies} />
        <StandardDeviation />
        <Greeks />
      </div>
      <StrategyChart />
    </Layout>
  );
}
