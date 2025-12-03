import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  type FieldArrayWithId,
  type UseFieldArrayAppend,
  type UseFieldArrayRemove,
  type UseFormReturn,
} from "react-hook-form";
import AddLeg from "./AddLeg";
import ConfigureLegExpiry from "./ConfigureLegExpiry";
import Lots from "./Lots";
import OptionType from "./OptionType";
import Positions from "./Positions";
import Segments from "./Segments";
import StrikeCriteria from "./StrikeCriteria";
import StrikeType from "./StrikeType";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

export default function ConfigureLeg({
  form,
  append,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
  fields: FieldArrayWithId<StrategyBuilderFormData, "legs", "id">[];
  append: UseFieldArrayAppend<StrategyBuilderFormData, "legs">;
  remove: UseFieldArrayRemove;
}) {
  return (
    <section className="px-5">
      <div className="bg-card rounded-xl border-2">
        <div className="px-7 pt-7">
          <h3 className="text-symbol-xs font-medium">Configure Leg</h3>
        </div>
        <div className="relative flex">
          <div className="flex flex-1">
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
                    Option Type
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
              name="quantity"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                  <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                    Lots
                  </FormLabel>
                  <FormControl>
                    <Lots field={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="flex flex-1">
            <FormField
              control={form.control}
              name="configureLegExpiry"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                  <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                    Expiry
                  </FormLabel>
                  <FormControl>
                    <ConfigureLegExpiry field={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="strikeType"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                  <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                    Strike Type
                  </FormLabel>
                  <FormControl>
                    <StrikeType field={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="strikeCriteria"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                  <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                    Strike Criteria
                  </FormLabel>
                  <FormControl>
                    <StrikeCriteria field={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
        <div className="flex justify-center p-7">
          <AddLeg form={form} append={append} />
        </div>
      </div>
    </section>
  );
}
