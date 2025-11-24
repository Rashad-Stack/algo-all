import { Input } from "@/components/ui/input";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import useStrategyBuilder from "./use-strategy-builder";

export default function StrategyName() {
  const { form } = useStrategyBuilder();

  return (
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
  );
}
