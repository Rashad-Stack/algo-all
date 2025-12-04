import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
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
import { useFieldArray, type UseFormReturn } from "react-hook-form";
import AdjustmentStrategyFeatures from "./AddjustmentStrategyFeatures";
import AdjustChart from "./AdjustChart";
import Adjustments from "./Adjustments";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

export default function Adjustment({
  form,
  index,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
  index: number;
}) {
  const options = [
    "roll-tested-wing",
    "hedge-on-big-loss",
    "convert-to-butterfly",
    "weekly-roll-to-next-expiry",
    "lock-profit-&-trail",
  ];

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: `legs.${index}.adjustments`,
  });

  return (
    <div className="bg-card flex gap-[22px]">
      <div className="flex-1">
        <div className="flex items-end justify-between">
          <FormField
            control={form.control}
            name={`legs.${index}.adjustmentOption`}
            render={({ field }) => (
              <FormItem className="max-w-[207px] flex-1 space-y-[7.05px]">
                <FormControl>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="bg-card w-full cursor-pointer border-2 border-[#D3D3D3] text-[#8C8C8C]">
                      <SelectValue
                        placeholder="Select an Adjustment"
                        className="placeholder:text-[#8C8C8C]"
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {options.map((option, index) => (
                        <SelectItem
                          key={index}
                          value={option}
                          className="cursor-pointer"
                        >
                          {option.replace(/-/g, " ").toUpperCase()}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="button"
            className="cursor-pointer text-sm leading-[22px] font-normal"
            onClick={() => append(fields[index])}
          >
            <Icon src="/icons/plus.svg" />
            <span>Add Adjustment</span>
          </Button>
        </div>

        <Adjustments
          form={form}
          fields={fields}
          remove={remove}
          index={index}
        />

        <AdjustmentStrategyFeatures form={form} fields={fields} index={index} />
      </div>
      <div className="flex-1">
        <AdjustChart />
      </div>
    </div>
  );
}
