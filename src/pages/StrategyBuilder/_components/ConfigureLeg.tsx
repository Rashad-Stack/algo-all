import { Button } from "@/components/ui/button";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Trash2 } from "lucide-react";
import type {
  FieldArrayWithId,
  UseFieldArrayAppend,
  UseFieldArrayRemove,
  UseFormReturn,
} from "react-hook-form";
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
  fields,
  append,
  remove,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
  fields: FieldArrayWithId<StrategyBuilderFormData>[];
  append: UseFieldArrayAppend<StrategyBuilderFormData>;
  remove: UseFieldArrayRemove;
}) {
  return (
    <section className="px-5">
      <div className="bg-card rounded-xl border-2">
        <div className="px-7 pt-7">
          <h3 className="text-symbol-xs font-medium">Configure Leg</h3>
        </div>
        {fields &&
          fields.length > 0 &&
          fields.map((field, index) => (
            <div key={field.id} className="relative flex">
              {fields.length > 1 && (
                <button
                  type="button"
                  className="absolute top-0 right-4 cursor-pointer text-red-500"
                  onClick={() => remove(index)}
                >
                  <Trash2 size={16} />
                </button>
              )}

              <div className="flex flex-1">
                <FormField
                  control={form.control}
                  name={`configureLeg.${index}.segments`}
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
                  name={`configureLeg.${index}.positions`}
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
                  name={`configureLeg.${index}.optionType`}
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
                  name={`configureLeg.${index}.lots`}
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
                  name={`configureLeg.${index}.configureLegExpiry`}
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
                  name={`configureLeg.${index}.strikeType`}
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
                  name={`configureLeg.${index}.strikeCriteria`}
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
          ))}

        <div className="flex justify-center p-7">
          <Button
            type="button"
            className="text-primary bg-primary/30! cursor-pointer rounded-sm text-[11px] leading-[22px] font-normal"
            onClick={() =>
              append({
                segments: "OPT",
                positions: "BUY",
                optionType: "CE",
                lots: 22000,
                configureLegExpiry: "",
                strikeType: "",
                strikeCriteria: "",
              })
            }
          >
            Add Leg
          </Button>
        </div>
      </div>
    </section>
  );
}
