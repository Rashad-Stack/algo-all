import Icon from "@/components/Icon";
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type {
  FieldArrayWithId,
  UseFieldArrayRemove,
  UseFormReturn,
} from "react-hook-form";
import AdjustmentQty from "./AdjustmentQty";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

export default function Adjustments({
  form,
  index,
  fields,
  remove,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
  index: number;
  fields: FieldArrayWithId<
    StrategyBuilderFormData,
    `legs.${number}.adjustments`,
    "id"
  >[];
  remove: UseFieldArrayRemove;
}) {
  return (
    <div>
      {fields &&
        fields.length > 0 &&
        fields.map((_, idx) => (
          <div key={index} className="bg-card mt-4 rounded-t-xl px-6 py-7">
            <div className="bg-card w-full">
              <div className="flex w-full items-center justify-end gap-2">
                <button
                  type="button"
                  className="cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Add your edit logic here
                  }}
                >
                  <Icon src="/icons/pen.svg" />
                </button>
                <button
                  type="button"
                  className="cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    remove(index);
                  }}
                >
                  <Icon src="/icons/trash.svg" />
                </button>
              </div>
              <div className="mx-auto flex max-w-4xl items-center gap-2.5">
                <FormField
                  control={form.control}
                  name={`legs.${index}.adjustments.${idx}.strikeCriteria`}
                  render={({ field }) => (
                    <FormItem className="flex-1 space-y-[7.05px]">
                      <FormControl>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3] bg-transparent text-[#8C8C8C]">
                            <SelectValue
                              placeholder="Select Strike Criteria"
                              className="placeholder:text-[#8C8C8C]"
                            />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ATM" className="cursor-pointer">
                              ATM Type
                            </SelectItem>
                            <SelectItem value="OTM" className="cursor-pointer">
                              OTM Type
                            </SelectItem>
                            <SelectItem value="IFP" className="cursor-pointer">
                              IFP Type
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name={`legs.${index}.adjustments.${idx}.strikeType`}
                  render={({ field }) => (
                    <FormItem className="flex-1 space-y-[7.05px]">
                      <FormControl>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3] bg-transparent text-[#8C8C8C]">
                            <SelectValue
                              placeholder="Select Strike Criteria"
                              className="placeholder:text-[#8C8C8C]"
                            />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ITM" className="cursor-pointer">
                              ITM
                            </SelectItem>
                            <SelectItem value="OTM" className="cursor-pointer">
                              OTM
                            </SelectItem>
                            <SelectItem value="ATM" className="cursor-pointer">
                              ATM
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name={`legs.${index}.adjustments.${idx}.expiryType`}
                  render={({ field }) => (
                    <FormItem className="flex-1 space-y-[7.05px]">
                      <FormControl>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3] bg-transparent text-[#8C8C8C]">
                            <SelectValue
                              placeholder="Select Strike Criteria"
                              className="placeholder:text-[#8C8C8C]"
                            />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem
                              value="weekly"
                              className="cursor-pointer"
                            >
                              Weekly
                            </SelectItem>
                            <SelectItem
                              value="monthly"
                              className="cursor-pointer"
                            >
                              Monthly
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex items-center gap-2.5 px-6 py-7">
                  <FormField
                    control={form.control}
                    name={`legs.${index}.adjustments.${idx}.quantity`}
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-[7.05px]">
                        <FormControl>
                          <AdjustmentQty field={field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`legs.${index}.adjustments.${idx}.positions`}
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-[7.05px]">
                        <FormControl>
                          <span
                            className={cn(
                              "grid size-[25px] cursor-pointer place-items-center rounded-[5px] bg-[#CEF3D8] text-[9px] leading-[22px] font-bold text-[#2FCA58]",
                            )}
                          >
                            {field.value ? field.value[0].toUpperCase() : ""}
                          </span>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`legs.${index}.adjustments.${idx}.optionType`}
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-[7.05px]">
                        <FormControl>
                          <span
                            className={cn(
                              "grid size-[25px] cursor-pointer place-items-center rounded-[5px] bg-[#FBDDBC] text-[9px] leading-[22px] font-bold text-[#EF8B1D]",
                            )}
                          >
                            {field.value}
                          </span>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
    </div>
  );
}
