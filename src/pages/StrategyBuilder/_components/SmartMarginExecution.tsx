import { Checkbox } from "@/components/ui/checkbox";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import type { UseFormReturn } from "react-hook-form";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

export default function SmartMarginExecution({
  form,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
}) {
  return (
    <div className="bg-card space-y-[25px] rounded-lg p-6">
      <h3 className="text-sm leading-[100%] font-medium">
        Smart Margin Execution
      </h3>

      <FormField
        control={form.control}
        name="sellDelay"
        render={({ field }) => (
          <FormItem className="flex-1 space-y-[7.05px]">
            <FormLabel
              htmlFor="sellDelay.enabled"
              className="cursor-pointer text-[9px] leading-[22px] font-normal"
            >
              <Checkbox
                id="sellDelay.enabled"
                checked={field.value?.enabled}
                onCheckedChange={(value) =>
                  field.onChange({ ...field.value, enabled: value })
                }
              />
              Sell will be delayed by
            </FormLabel>
            <FormControl>
              <div className="flex gap-3">
                <Input
                  placeholder="Sec"
                  disabled={!field?.value?.enabled}
                  value={field?.value?.delaySeconds}
                  className="bg-[#D3D3D3] placeholder:text-[#6C6C6C]"
                  onChange={(e) =>
                    field.onChange({
                      ...field.value,
                      delaySeconds: e.target.value,
                    })
                  }
                />
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
