import Overview from "./_components/Overview";
import Strategies from "./_components/Strategies";
import UserOverview from "./_components/UserOverview";

export default function Dashboard() {
  return (
    <main>
      <Overview />
      <UserOverview />
      <Strategies />
    </main>
  );
}
