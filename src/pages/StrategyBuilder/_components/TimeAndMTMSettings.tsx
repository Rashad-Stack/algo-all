import { Checkbox } from "@/components/ui/checkbox";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import type { UseFormReturn } from "react-hook-form";
import BeforeExpiryEndDate from "./BeforeExpiryEndDate";
import BeforeExpiryStartDate from "./BeforeExpiryStartDate";
import CheckCondition from "./CheckCondition";
import Expiry from "./Expiry";
import NoEntry from "./NoEntry";
import OverallStopLoss from "./OverallStopLoss";
import OverallTarget from "./OverallTarget";
import SLReEntry from "./SLReEntry";
import StartTime from "./StartTime";
import StrategyFeature from "./StrategyFeature";
import TargetReEntry from "./TargetReEntry";
import Type from "./Type";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

export default function TimeAndMTMSettings({
  form,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
}) {
  return (
    <section>
      <div className="mt-1.5 grid grid-cols-12 gap-1.5 px-5">
        <div className="bg-card col-span-7 rounded-xl border-2 p-7">
          <h3 className="text-symbol-xs font-medium">Time Settings</h3>
          <div className="mt-[35px] flex items-end gap-[38.29px]">
            <FormField
              control={form.control}
              name="strategyFeature"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-[7.05px]">
                  <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                    Strategy Feature
                  </FormLabel>
                  <FormControl>
                    <StrategyFeature field={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="Immediate"
              render={({ field }) => (
                <FormItem className="flex flex-1 items-center gap-2 space-y-[7.05px]">
                  <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                    Immediate
                  </FormLabel>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      className="h-3 w-7 cursor-pointer"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="mt-[25px] flex justify-between">
            <FormField
              control={form.control}
              name="startTime"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-1.5">
                  <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                    Start Time
                  </FormLabel>
                  <FormControl>
                    <StartTime field={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="endTime"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-1.5">
                  <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                    End Time
                  </FormLabel>
                  <FormControl>
                    <StartTime field={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="checkConditionTime"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-1.5">
                  <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                    Check condition next day after (Time)
                  </FormLabel>
                  <FormControl>
                    <CheckCondition field={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="mt-[24.83px] grid grid-cols-2 gap-[31px]">
            <FormField
              control={form.control}
              name="expiry"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-1.5">
                  <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                    Expiry
                  </FormLabel>
                  <FormControl>
                    <Expiry field={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-1.5">
                  <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                    Type
                  </FormLabel>
                  <FormControl>
                    <Type field={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="beforeExpiryStartDate"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-1.5">
                  <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                    Day Before Expiry (Start Date)
                  </FormLabel>
                  <FormControl>
                    <BeforeExpiryStartDate field={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="beforeExpiryEndDate"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-1.5">
                  <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                    Day Before Expiry (End Date)
                  </FormLabel>
                  <FormControl>
                    <BeforeExpiryEndDate field={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
        <div className="bg-card col-span-5 rounded-xl border-2 p-7">
          <h3 className="text-symbol-xs font-medium">Overall MTM Settings</h3>

          <div className="mt-[35px] grid grid-cols-3 items-center gap-[25px]">
            <FormField
              control={form.control}
              name="overallTarget"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-1.5">
                  <div className="flex gap-[11.01px]">
                    <Checkbox
                      id="target"
                      className="border-primary cursor-pointer border-2"
                    />

                    <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                      Overall Target
                    </FormLabel>
                  </div>

                  <FormControl>
                    <OverallTarget field={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="targetReEntry"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-1.5">
                  <div className="flex gap-[11.01px]">
                    <Checkbox
                      id="target"
                      className="border-primary cursor-pointer border-2"
                    />

                    <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                      Target Re-entry
                    </FormLabel>
                  </div>
                  <FormControl>
                    <TargetReEntry field={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="slReEntry"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-1.5">
                  <div className="flex gap-[11.01px]">
                    <Checkbox
                      id="target"
                      className="border-primary cursor-pointer border-2"
                    />

                    <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                      SL Re-entry
                    </FormLabel>
                  </div>
                  <FormControl>
                    <SLReEntry field={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="mt-[35px] grid grid-cols-3 items-center gap-[25px]">
            <FormField
              control={form.control}
              name="overallStopLoss"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-1.5">
                  <div className="flex gap-[11.01px]">
                    <Checkbox
                      id="target"
                      className="border-primary cursor-pointer border-2"
                    />

                    <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                      Overall stoploss
                    </FormLabel>
                  </div>
                  <FormControl>
                    <OverallStopLoss field={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="mt-[35px] grid grid-cols-3 items-center gap-[25px]">
            <FormField
              control={form.control}
              name="noEntry"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-1.5">
                  <div className="flex gap-[11.01px]">
                    <Checkbox
                      id="target"
                      className="border-primary cursor-pointer border-2"
                    />

                    <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                      No Entry
                    </FormLabel>
                  </div>
                  <FormControl>
                    <NoEntry field={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
