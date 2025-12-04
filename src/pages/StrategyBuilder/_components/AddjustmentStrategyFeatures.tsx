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
import type { FieldArrayWithId, UseFormReturn } from "react-hook-form";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

export default function AdjustmentStrategyFeatures({
  form,
  index,
  fields,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
  index: number;
  fields: FieldArrayWithId<
    StrategyBuilderFormData,
    `legs.${number}.adjustments`,
    "id"
  >[];
}) {
  return (
    <div className="flex max-w-xs flex-wrap">
      {fields &&
        fields.length > 0 &&
        fields.map((_, idx) => (
          <div key={fields[idx].id} className="bg-card flex">
            <FormField
              control={form.control}
              name={`legs.${index}.adjustments.${idx}.target`}
              render={({ field }) => (
                <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                  <FormLabel
                    htmlFor={`legs.${index}.adjustments.${idx}.target`}
                    className="cursor-pointer text-[9px] leading-[22px] font-normal"
                  >
                    <Checkbox
                      id={`legs.${index}.adjustments.${idx}.target`}
                      checked={field?.value?.active}
                      onCheckedChange={(value) =>
                        field.onChange({ ...field.value, active: value })
                      }
                    />
                    Target
                  </FormLabel>
                  <FormControl>
                    <div className="flex gap-3">
                      <Select
                        value={field?.value?.type}
                        onValueChange={(value) =>
                          field.onChange({ ...field.value, type: value })
                        }
                        disabled={!field?.value?.active}
                      >
                        <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3] bg-transparent text-[#8C8C8C]">
                          <SelectValue
                            placeholder="Select Strike Criteria"
                            className="placeholder:text-[#8C8C8C]"
                          />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="%" className="cursor-pointer">
                            %
                          </SelectItem>
                          <SelectItem value="$" className="cursor-pointer">
                            $
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        disabled={!field?.value?.active}
                        value={field?.value?.value}
                        onChange={(e) =>
                          field.onChange({
                            ...field.value,
                            value: e.target.value,
                          })
                        }
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`legs.${index}.adjustments.${idx}.stoploss`}
              render={({ field }) => (
                <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                  <FormLabel
                    htmlFor={`legs.${index}.adjustments.${idx}.stoploss`}
                    className="cursor-pointer text-[9px] leading-[22px] font-normal"
                  >
                    <Checkbox
                      id={`legs.${index}.adjustments.${idx}.stoploss`}
                      checked={field?.value?.active}
                      onCheckedChange={(value) =>
                        field.onChange({ ...field.value, active: value })
                      }
                    />
                    Stoploss
                  </FormLabel>
                  <FormControl>
                    <div className="flex gap-3">
                      <Select
                        value={field?.value?.type}
                        onValueChange={(value) =>
                          field.onChange({ ...field.value, type: value })
                        }
                        disabled={!field?.value?.active}
                      >
                        <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3] bg-transparent text-[#8C8C8C]">
                          <SelectValue
                            placeholder="Select Strike Criteria"
                            className="placeholder:text-[#8C8C8C]"
                          />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="%" className="cursor-pointer">
                            %
                          </SelectItem>
                          <SelectItem value="$" className="cursor-pointer">
                            $
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        disabled={!field?.value?.active}
                        value={field?.value?.value}
                        onChange={(e) =>
                          field.onChange({
                            ...field.value,
                            value: e.target.value,
                          })
                        }
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`legs.${index}.adjustments.${idx}.trailSL`}
              render={({ field }) => (
                <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                  <FormLabel
                    htmlFor={`legs.${index}.adjustments.${idx}.trailSL`}
                    className="cursor-pointer text-[9px] leading-[22px] font-normal"
                  >
                    <Checkbox
                      id={`legs.${index}.adjustments.${idx}.trailSL`}
                      checked={field?.value?.active}
                      onCheckedChange={(value) =>
                        field.onChange({ ...field.value, active: value })
                      }
                    />
                    Trail SL
                  </FormLabel>
                  <FormControl>
                    <div className="flex gap-3">
                      <Select
                        value={field?.value?.type}
                        onValueChange={(value) =>
                          field.onChange({ ...field.value, type: value })
                        }
                        disabled={!field?.value?.active}
                      >
                        <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3] bg-transparent text-[#8C8C8C]">
                          <SelectValue
                            placeholder="Select Strike Criteria"
                            className="placeholder:text-[#8C8C8C]"
                          />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="%" className="cursor-pointer">
                            %
                          </SelectItem>
                          <SelectItem value="$" className="cursor-pointer">
                            $
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        disabled={!field?.value?.active}
                        value={field?.value?.value}
                        onChange={(e) =>
                          field.onChange({
                            ...field.value,
                            value: e.target.value,
                          })
                        }
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`legs.${index}.adjustments.${idx}.waitAndTrade`}
              render={({ field }) => (
                <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                  <FormLabel
                    htmlFor={`legs.${index}.adjustments.${idx}.waitAndTrade`}
                    className="cursor-pointer text-[9px] leading-[22px] font-normal"
                  >
                    <Checkbox
                      id={`legs.${index}.adjustments.${idx}.waitAndTrade`}
                      checked={field?.value?.active}
                      onCheckedChange={(value) =>
                        field.onChange({ ...field.value, active: value })
                      }
                    />
                    Wait and Trade
                  </FormLabel>
                  <FormControl>
                    <div className="flex gap-3">
                      <Select
                        value={field?.value?.type}
                        onValueChange={(value) =>
                          field.onChange({ ...field.value, type: value })
                        }
                        disabled={!field?.value?.active}
                      >
                        <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3] bg-transparent text-[#8C8C8C]">
                          <SelectValue
                            placeholder="Select Strike Criteria"
                            className="placeholder:text-[#8C8C8C]"
                          />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="%" className="cursor-pointer">
                            %
                          </SelectItem>
                          <SelectItem value="$" className="cursor-pointer">
                            $
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        disabled={!field?.value?.active}
                        value={field?.value?.value}
                        onChange={(e) =>
                          field.onChange({
                            ...field.value,
                            value: e.target.value,
                          })
                        }
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`legs.${index}.adjustments.${idx}.reEntrySL`}
              render={({ field }) => (
                <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                  <FormLabel
                    htmlFor={`legs.${index}.adjustments.${idx}.reEntrySL`}
                    className="cursor-pointer text-[9px] leading-[22px] font-normal"
                  >
                    <Checkbox
                      id={`legs.${index}.adjustments.${idx}.reEntrySL`}
                      checked={field?.value?.active}
                      onCheckedChange={(value) =>
                        field.onChange({ ...field.value, active: value })
                      }
                    />
                    Re-Entry (SL)
                  </FormLabel>
                  <FormControl>
                    <div className="flex gap-3">
                      <Select
                        value={field?.value?.type}
                        onValueChange={(value) =>
                          field.onChange({ ...field.value, type: value })
                        }
                        disabled={!field?.value?.active}
                      >
                        <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3] bg-transparent text-[#8C8C8C]">
                          <SelectValue
                            placeholder="Select Strike Criteria"
                            className="placeholder:text-[#8C8C8C]"
                          />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="%" className="cursor-pointer">
                            %
                          </SelectItem>
                          <SelectItem value="$" className="cursor-pointer">
                            $
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        disabled={!field?.value?.active}
                        value={field?.value?.value}
                        onChange={(e) =>
                          field.onChange({
                            ...field.value,
                            value: e.target.value,
                          })
                        }
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`legs.${index}.adjustments.${idx}.reEntryTP`}
              render={({ field }) => (
                <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                  <FormLabel
                    htmlFor={`legs.${index}.adjustments.${idx}.reEntryTP`}
                    className="cursor-pointer text-[9px] leading-[22px] font-normal"
                  >
                    <Checkbox
                      id={`legs.${index}.adjustments.${idx}.reEntryTP`}
                      checked={field?.value?.active}
                      onCheckedChange={(value) =>
                        field.onChange({ ...field.value, active: value })
                      }
                    />
                    Re-Entry (TP)
                  </FormLabel>
                  <FormControl>
                    <div className="flex gap-3">
                      <Select
                        value={field?.value?.type}
                        onValueChange={(value) =>
                          field.onChange({ ...field.value, type: value })
                        }
                        disabled={!field?.value?.active}
                      >
                        <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3] bg-transparent text-[#8C8C8C]">
                          <SelectValue
                            placeholder="Select Strike Criteria"
                            className="placeholder:text-[#8C8C8C]"
                          />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="%" className="cursor-pointer">
                            %
                          </SelectItem>
                          <SelectItem value="$" className="cursor-pointer">
                            $
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        disabled={!field?.value?.active}
                        value={field?.value?.value}
                        onChange={(e) =>
                          field.onChange({
                            ...field.value,
                            value: e.target.value,
                          })
                        }
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`legs.${index}.adjustments.${idx}.rangeBreakout`}
              render={({ field }) => (
                <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                  <FormLabel
                    htmlFor={`legs.${index}.adjustments.${idx}.rangeBreakout`}
                    className="cursor-pointer text-[9px] leading-[22px] font-normal"
                  >
                    <Checkbox
                      id={`legs.${index}.adjustments.${idx}.rangeBreakout`}
                      checked={field?.value?.active}
                      onCheckedChange={(value) =>
                        field.onChange({ ...field.value, active: value })
                      }
                    />
                    Range Breakout
                  </FormLabel>
                  <FormControl>
                    <div className="flex gap-3">
                      <Select
                        value={field?.value?.type}
                        onValueChange={(value) =>
                          field.onChange({ ...field.value, type: value })
                        }
                        disabled={!field?.value?.active}
                      >
                        <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3] bg-transparent text-[#8C8C8C]">
                          <SelectValue
                            placeholder="Select Strike Criteria"
                            className="placeholder:text-[#8C8C8C]"
                          />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="%" className="cursor-pointer">
                            %
                          </SelectItem>
                          <SelectItem value="$" className="cursor-pointer">
                            $
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        disabled={!field?.value?.active}
                        value={field?.value?.value}
                        onChange={(e) =>
                          field.onChange({
                            ...field.value,
                            value: e.target.value,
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
        ))}
    </div>
  );
}
