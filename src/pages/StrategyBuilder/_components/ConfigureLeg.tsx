import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import type { UseFormReturn } from "react-hook-form";
import Lots from "./Lots";
import OptionType from "./OptionType";
import Positions from "./Positions";
import Segments from "./Segments";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

export default function ConfigureLeg({
  form,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
}) {
  return (
    <section className="px-5">
      <div className="bg-card rounded-xl border-2">
        <div className="flex">
          <FormField
            control={form.control}
            name="segments"
            render={({ field }) => (
              <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                  Segments
                </FormLabel>
                <FormControl>
                  <Segments field={field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="positions"
            render={({ field }) => (
              <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                  Positions
                </FormLabel>
                <FormControl>
                  <Positions field={field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="optionType"
            render={({ field }) => (
              <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                  Positions
                </FormLabel>
                <FormControl>
                  <OptionType field={field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="lots"
            render={({ field }) => (
              <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                  Positions
                </FormLabel>
                <FormControl>
                  <Lots field={field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>
    </section>
  );
}
