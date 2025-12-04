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

export default function DaysToExecute({
  form,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
}) {
  return (
    <div className="bg-card space-y-[25px] rounded-lg p-6">
      <h3 className="text-sm leading-[100%] font-medium">Days to Execute</h3>

      <div className="flex justify-between">
        <div className="flex flex-1 flex-col items-start justify-start">
          <FormField
            control={form.control}
            name="daysExecute.allDays"
            render={({ field }) => (
              <FormItem className="flex flex-1 flex-row-reverse items-center space-y-[7.05px]">
                <FormLabel
                  htmlFor="daysExecute.allDays"
                  className="cursor-pointer text-[9px] leading-[22px] font-normal"
                >
                  Select All Days
                </FormLabel>
                <FormControl>
                  <Checkbox
                    id="daysExecute.allDays"
                    checked={field.value}
                    onCheckedChange={(value) => field.onChange(value)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="daysExecute.monday"
            render={({ field }) => (
              <FormItem className="flex flex-1 flex-row-reverse items-center space-y-[7.05px]">
                <FormLabel
                  htmlFor="daysExecute.monday"
                  className="cursor-pointer text-[9px] leading-[22px] font-normal"
                >
                  Monday
                </FormLabel>
                <FormControl>
                  <Checkbox
                    id="daysExecute.monday"
                    checked={field.value}
                    onCheckedChange={(value) => field.onChange(value)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="daysExecute.tuesday"
            render={({ field }) => (
              <FormItem className="flex flex-1 flex-row-reverse items-center space-y-[7.05px]">
                <FormLabel
                  htmlFor="daysExecute.tuesday"
                  className="cursor-pointer text-[9px] leading-[22px] font-normal"
                >
                  Tuesday
                </FormLabel>
                <FormControl>
                  <Checkbox
                    id="daysExecute.tuesday"
                    checked={field.value}
                    onCheckedChange={(value) => field.onChange(value)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="daysExecute.wednesday"
            render={({ field }) => (
              <FormItem className="flex flex-1 flex-row-reverse items-center space-y-[7.05px]">
                <FormLabel
                  htmlFor="daysExecute.wednesday"
                  className="cursor-pointer text-[9px] leading-[22px] font-normal"
                >
                  Wednesday
                </FormLabel>
                <FormControl>
                  <Checkbox
                    id="daysExecute.wednesday"
                    checked={field.value}
                    onCheckedChange={(value) => field.onChange(value)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="flex flex-1 flex-col items-start justify-start">
          <FormField
            control={form.control}
            name="daysExecute.thursday"
            render={({ field }) => (
              <FormItem className="flex flex-1 flex-row-reverse items-center space-y-[7.05px]">
                <FormLabel
                  htmlFor="daysExecute.thursday"
                  className="cursor-pointer text-[9px] leading-[22px] font-normal"
                >
                  Thursday
                </FormLabel>
                <FormControl>
                  <Checkbox
                    id="daysExecute.thursday"
                    checked={field.value}
                    onCheckedChange={(value) => field.onChange(value)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="daysExecute.friday"
            render={({ field }) => (
              <FormItem className="flex flex-1 flex-row-reverse items-center space-y-[7.05px]">
                <FormLabel
                  htmlFor="daysExecute.friday"
                  className="cursor-pointer text-[9px] leading-[22px] font-normal"
                >
                  Friday
                </FormLabel>
                <FormControl>
                  <Checkbox
                    id="daysExecute.friday"
                    checked={field.value}
                    onCheckedChange={(value) => field.onChange(value)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="daysExecute.saturday"
            render={({ field }) => (
              <FormItem className="flex flex-1 flex-row-reverse items-center space-y-[7.05px]">
                <FormLabel
                  htmlFor="daysExecute.saturday"
                  className="cursor-pointer text-[9px] leading-[22px] font-normal"
                >
                  Saturday
                </FormLabel>
                <FormControl>
                  <Checkbox
                    id="daysExecute.saturday"
                    checked={field.value}
                    onCheckedChange={(value) => field.onChange(value)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="daysExecute.sunday"
            render={({ field }) => (
              <FormItem className="flex flex-1 flex-row-reverse items-center space-y-[7.05px]">
                <FormLabel
                  htmlFor="daysExecute.sunday"
                  className="cursor-pointer text-[9px] leading-[22px] font-normal"
                >
                  Sunday
                </FormLabel>
                <FormControl>
                  <Checkbox
                    id="daysExecute.sunday"
                    checked={field.value}
                    onCheckedChange={(value) => field.onChange(value)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>
    </div>
  );
}
