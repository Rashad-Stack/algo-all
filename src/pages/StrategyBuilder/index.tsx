import { Form } from "@/components/ui/form";
import TimeAndMTMSettings from "./_components/TimeAndMTMSettings";
import TopBar from "./_components/TopBar";
import useStrategyBuilder from "./_components/use-strategy-builder";

export default function StrategyBuilder() {
  const { form, onSubmit } = useStrategyBuilder();

  return (
    <main>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <TopBar />
          <TimeAndMTMSettings />
        </form>
      </Form>{" "}
    </main>
  );
}
