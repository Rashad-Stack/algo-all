import Faq from "./_components/Faq";
import GetInTouch from "./_components/GetInTouch";
import Hero from "./_components/Hero";
import SmartTradingFeature from "./_components/SmartTradingFeature";
import TradingPlan from "./_components/TradingPlan";

export default function Home() {
  return (
    <main className="bg-white">
      <Hero />
      <SmartTradingFeature />
      <TradingPlan />
      <GetInTouch />
      <Faq />
    </main>
  );
}
