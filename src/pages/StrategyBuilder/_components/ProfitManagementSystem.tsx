import { Checkbox } from "@/components/ui/checkbox";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { UseFormReturn } from "react-hook-form";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

export default function ProfitManagementSystem({
  form,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
}) {
  return (
    <div>
      <FormField
        control={form.control}
        name="profit"
        render={({ field: profitField }) => (
          <FormItem className="flex-1 space-y-[7.05px]">
            <FormLabel
              htmlFor="sellDelay.enabled"
              className="cursor-pointer text-[9px] leading-[22px] font-normal"
            >
              <Checkbox
                id="profit.enabled"
                checked={profitField.value?.enabled}
                onCheckedChange={(value) =>
                  profitField.onChange({ ...profitField.value, enabled: value })
                }
              />
              Profit
            </FormLabel>
            <FormControl>
              <div className="gap-3">
                <FormField
                  disabled={!profitField?.value?.enabled}
                  control={form.control}
                  name="profit.lockProfile"
                  render={({ field }) => (
                    <FormItem className="flex-1 space-y-[7.05px]">
                      <FormControl>
                        <Select
                          disabled={!profitField?.value?.enabled}
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger className="border-border w-fit rounded-[3px] border-2 bg-[#D3D3D3]">
                            <SelectValue placeholder="Select hour" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem
                              value="lock-first"
                              className="cursor-pointer"
                            >
                              Lock First
                            </SelectItem>

                            <SelectItem
                              value="lock-all"
                              className="cursor-pointer"
                            >
                              Lock All
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-x-[72px] gap-y-[35px]">
                  <FormField
                    disabled={!profitField?.value?.enabled}
                    control={form.control}
                    name="profit.profitReaches"
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-[7.05px]">
                        <FormLabel
                          htmlFor="profit.profitReaches"
                          className="cursor-pointer text-[9px] leading-[22px] font-normal"
                        >
                          If Profit Reaches
                        </FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-[#D3D3D3]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    disabled={!profitField?.value?.enabled}
                    control={form.control}
                    name="profit.lockProfitAt"
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-[7.05px]">
                        <FormLabel
                          htmlFor="profit.lockProfitAt"
                          className="cursor-pointer text-[9px] leading-[22px] font-normal"
                        >
                          Lock Profit At
                        </FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-[#D3D3D3]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    disabled={!profitField?.value?.enabled}
                    control={form.control}
                    name="profit.profitReaches"
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-[7.05px]">
                        <FormLabel
                          htmlFor="profit.profitReaches"
                          className="cursor-pointer text-[9px] leading-[22px] font-normal"
                        >
                          For every increase in profit by
                        </FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-[#D3D3D3]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    disabled={!profitField?.value?.enabled}
                    control={form.control}
                    name="profit.profitReaches"
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-[7.05px]">
                        <FormLabel
                          htmlFor="profit.profitReaches"
                          className="cursor-pointer text-[9px] leading-[22px] font-normal"
                        >
                          Trail minimum profit by
                        </FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-[#D3D3D3]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
