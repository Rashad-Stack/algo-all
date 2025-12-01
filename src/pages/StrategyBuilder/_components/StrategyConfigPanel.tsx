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
import type { UseFormReturn } from "react-hook-form";
import Quantity from "./Quantity";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

export default function StrategyConfigPanel({
  form,
  index,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
  index: number;
}) {
  return (
    <div className="bg-card w-full">
      <div className="mx-auto flex max-w-4xl">
        <FormField
          control={form.control}
          name={`legs.${index}.strikeCriteria`}
          render={({ field }) => (
            <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange}>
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
          name={`legs.${index}.strikeType`}
          render={({ field }) => (
            <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange}>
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
          name={`legs.${index}.expiryType`}
          render={({ field }) => (
            <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3] bg-transparent text-[#8C8C8C]">
                    <SelectValue
                      placeholder="Select Strike Criteria"
                      className="placeholder:text-[#8C8C8C]"
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="weekly" className="cursor-pointer">
                      Weekly
                    </SelectItem>
                    <SelectItem value="monthly" className="cursor-pointer">
                      Monthly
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
          name={`legs.${index}.quantity`}
          render={({ field }) => (
            <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
              <FormControl>
                <Quantity field={field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}
