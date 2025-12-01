import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import type { UseFormReturn } from "react-hook-form";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

export default function LegsTopBar({
  form,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 gap-[21px]">
        <FormField
          control={form.control}
          name="squareOfOneLeg"
          render={({ field }) => (
            <FormItem className="flex flex-row-reverse space-y-[7.05px] px-6 py-7">
              <FormLabel className="text-[10px] leading-normal font-medium">
                Square off one leg
              </FormLabel>
              <FormControl>
                <Checkbox
                  checked={!!field.value}
                  onCheckedChange={(checked) => field.onChange(checked)}
                  className="bg-card"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="squareOfAllLeg"
          render={({ field }) => (
            <FormItem className="flex flex-row-reverse space-y-[7.05px] px-6 py-7">
              <FormLabel className="text-[10px] leading-normal font-medium">
                Square off all legs
              </FormLabel>
              <FormControl>
                <Checkbox
                  checked={!!field.value}
                  onCheckedChange={(checked) => field.onChange(checked)}
                  className="bg-card"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="moveSLtoCost"
          render={({ field }) => (
            <FormItem className="flex flex-row-reverse space-y-[7.05px] px-6 py-7">
              <FormLabel className="text-[10px] leading-normal font-medium">
                Move SL to Cost
              </FormLabel>
              <FormControl>
                <Checkbox
                  checked={!!field.value}
                  onCheckedChange={(checked) => field.onChange(checked)}
                  className="bg-card"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="waitAndTrade"
          render={({ field }) => (
            <FormItem className="flex flex-row-reverse space-y-[7.05px] px-6 py-7">
              <FormLabel className="text-[10px] leading-normal font-medium">
                Wait & Trade
              </FormLabel>
              <FormControl>
                <Checkbox
                  checked={!!field.value}
                  onCheckedChange={(checked) => field.onChange(checked)}
                  className="bg-card"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="reEntryExecutive"
          render={({ field }) => (
            <FormItem className="flex flex-row-reverse space-y-[7.05px] px-6 py-7">
              <FormLabel className="text-[10px] leading-normal font-medium">
                Re-Entry/ Re-Execute
              </FormLabel>
              <FormControl>
                <Checkbox
                  checked={!!field.value}
                  onCheckedChange={(checked) => field.onChange(checked)}
                  className="bg-card"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="rangeBreakout"
          render={({ field }) => (
            <FormItem className="flex flex-row-reverse space-y-[7.05px] px-6 py-7">
              <FormLabel className="text-[10px] leading-normal font-medium">
                Range Breakout
              </FormLabel>
              <FormControl>
                <Checkbox
                  checked={!!field.value}
                  onCheckedChange={(checked) => field.onChange(checked)}
                  className="bg-card"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="squareOffOnError"
          render={({ field }) => (
            <FormItem className="flex flex-row-reverse space-y-[7.05px] px-6 py-7">
              <FormLabel className="text-[10px] leading-normal font-medium">
                Square Off On Error
              </FormLabel>
              <FormControl>
                <Checkbox
                  checked={!!field.value}
                  onCheckedChange={(checked) => field.onChange(checked)}
                  className="bg-card"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <Badge className="bg-primary/40 text-foreground mx-7 mb-4 px-3.5 py-[3px] text-[10px]">
        Index: NIFTY
      </Badge>
    </div>
  );
}
