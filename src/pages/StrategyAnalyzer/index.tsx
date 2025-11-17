import StrategySelect from "./_components/StrategySelect";
import StrategyTableChart from "./_components/StrategyTableChart";
import TopBar from "./_components/TopBar";

export default function StrategyAnalyzer() {
  return (
    <main>
      <TopBar />
      <StrategySelect />
      <StrategyTableChart />
    </main>
  );
}
