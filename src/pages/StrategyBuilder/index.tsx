import { Form } from "@/components/ui/form";
import { useFieldArray } from "react-hook-form";
import ConfigureLeg from "./_components/ConfigureLeg";
import Legs from "./_components/Legs";
import TimeAndMTMSettings from "./_components/TimeAndMTMSettings";
import TopBar from "./_components/TopBar";
import useStrategyBuilder from "./_components/use-strategy-builder";

export default function StrategyBuilder() {
  const { form, onSubmit } = useStrategyBuilder();

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "legs",
  });

  return (
    <main>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <TopBar form={form} />
          <TimeAndMTMSettings form={form} />
          <ConfigureLeg
            form={form}
            fields={fields}
            append={append}
            remove={remove}
          />
          <Legs form={form} fields={fields} append={append} remove={remove} />
        </form>
      </Form>{" "}
    </main>
  );
}
