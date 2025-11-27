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

import type { UseFormReturn } from "react-hook-form";
import OrderType from "./OrderType";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

export default function TopBar({
  form,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
}) {
  return (
    <section>
      <div className="px-5">
        <h4 className="text-[15px] leading-normal font-medium text-[#6C6C6C]">
          Create your new custom strategy
        </h4>

        <div className="bg-card mt-[22px] flex rounded-xl border-2">
          <FormField
            control={form.control}
            name="strategyName"
            render={({ field }) => (
              <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                  Strategy Name
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter a strategy name"
                    {...field}
                    className="border-2 border-[#D3D3D3] text-[9px] leading-[22px] font-normal"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="strategyDescription"
            render={({ field }) => (
              <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                  Strategy Description
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter a strategy description"
                    {...field}
                    className="border-2 border-[#D3D3D3] text-[9px] leading-[22px] font-normal"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="orderType"
            render={({ field }) => (
              <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                  Order Type
                </FormLabel>
                <FormControl>
                  <OrderType field={field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="instruments"
            render={({ field }) => (
              <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                  Instruments
                </FormLabel>
                <FormControl>
                  <Select
                    {...field}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3]">
                      <SelectValue placeholder="Select Instrument" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="option1" className="cursor-pointer">
                        Option 1
                      </SelectItem>
                      <SelectItem value="option2" className="cursor-pointer">
                        Option 2
                      </SelectItem>
                      <SelectItem value="option3" className="cursor-pointer">
                        Option 3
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
            name="underlying"
            render={({ field }) => (
              <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
                <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                  Underlying
                </FormLabel>
                <FormControl>
                  <Select
                    {...field}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className="w-full cursor-pointer border-2 border-[#D3D3D3]">
                      <SelectValue placeholder="Select Underlying" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="option1" className="cursor-pointer">
                        Option 1
                      </SelectItem>
                      <SelectItem value="option2" className="cursor-pointer">
                        Option 2
                      </SelectItem>
                      <SelectItem value="option3" className="cursor-pointer">
                        Option 3
                      </SelectItem>
                    </SelectContent>
                  </Select>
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
