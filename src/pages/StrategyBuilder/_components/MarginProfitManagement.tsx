import type { UseFormReturn } from "react-hook-form";
import DaysToExecute from "./DaysToExecute";
import ProfitManagementSystem from "./ProfitManagementSystem";
import SmartMarginExecution from "./SmartMarginExecution";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

export default function MarginProfitManagement({
  form,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
}) {
  return (
    <section className="px-5">
      <div className="flex gap-1.5">
        <div className="flex-1 space-y-1.5">
          <SmartMarginExecution form={form} />
          <DaysToExecute form={form} />
        </div>

        <div className="bg-card flex-1 space-y-[25px] rounded-lg p-6">
          <h3 className="text-sm leading-[100%] font-medium">
            Profit Management System
          </h3>

          <ProfitManagementSystem form={form} />
        </div>
      </div>
    </section>
  );
}
