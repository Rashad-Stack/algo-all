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
import type { UseFormReturn } from "react-hook-form";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

export default function StrategyFeatures({
  form,
  index,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
  index: number;
}) {
  return (
    <div className="bg-card flex rounded-b-xl">
      <FormField
        control={form.control}
        name={`legs.${index}.target`}
        render={({ field }) => (
          <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
            <FormLabel
              htmlFor={`legs.${index}.target`}
              className="cursor-pointer text-[9px] leading-[22px] font-normal"
            >
              <Checkbox
                id={`legs.${index}.target`}
                checked={field.value.active}
                onCheckedChange={(value) =>
                  field.onChange({ ...field.value, active: value })
                }
              />
              Target
            </FormLabel>
            <FormControl>
              <div className="flex gap-3">
                <Select
                  value={field.value.type}
                  onValueChange={(value) =>
                    field.onChange({ ...field.value, type: value })
                  }
                  disabled={!field.value.active}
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
                  disabled={!field.value.active}
                  value={field.value.value}
                  onChange={(e) =>
                    field.onChange({ ...field.value, value: e.target.value })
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
        name={`legs.${index}.stoploss`}
        render={({ field }) => (
          <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
            <FormLabel
              htmlFor={`legs.${index}.stoploss`}
              className="cursor-pointer text-[9px] leading-[22px] font-normal"
            >
              <Checkbox
                id={`legs.${index}.stoploss`}
                checked={field.value.active}
                onCheckedChange={(value) =>
                  field.onChange({ ...field.value, active: value })
                }
              />
              Stoploss
            </FormLabel>
            <FormControl>
              <div className="flex gap-3">
                <Select
                  value={field.value.type}
                  onValueChange={(value) =>
                    field.onChange({ ...field.value, type: value })
                  }
                  disabled={!field.value.active}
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
                  disabled={!field.value.active}
                  value={field.value.value}
                  onChange={(e) =>
                    field.onChange({ ...field.value, value: e.target.value })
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
        name={`legs.${index}.trailSL`}
        render={({ field }) => (
          <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
            <FormLabel
              htmlFor={`legs.${index}.trailSL`}
              className="cursor-pointer text-[9px] leading-[22px] font-normal"
            >
              <Checkbox
                id={`legs.${index}.trailSL`}
                checked={field.value.active}
                onCheckedChange={(value) =>
                  field.onChange({ ...field.value, active: value })
                }
              />
              Trail SL
            </FormLabel>
            <FormControl>
              <div className="flex gap-3">
                <Select
                  value={field.value.type}
                  onValueChange={(value) =>
                    field.onChange({ ...field.value, type: value })
                  }
                  disabled={!field.value.active}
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
                  disabled={!field.value.active}
                  value={field.value.value}
                  onChange={(e) =>
                    field.onChange({ ...field.value, value: e.target.value })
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
        name={`legs.${index}.waitAndTrade`}
        render={({ field }) => (
          <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
            <FormLabel
              htmlFor={`legs.${index}.waitAndTrade`}
              className="cursor-pointer text-[9px] leading-[22px] font-normal"
            >
              <Checkbox
                id={`legs.${index}.waitAndTrade`}
                checked={field.value.active}
                onCheckedChange={(value) =>
                  field.onChange({ ...field.value, active: value })
                }
              />
              Wait and Trade
            </FormLabel>
            <FormControl>
              <div className="flex gap-3">
                <Select
                  value={field.value.type}
                  onValueChange={(value) =>
                    field.onChange({ ...field.value, type: value })
                  }
                  disabled={!field.value.active}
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
                  disabled={!field.value.active}
                  value={field.value.value}
                  onChange={(e) =>
                    field.onChange({ ...field.value, value: e.target.value })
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
        name={`legs.${index}.reEntrySL`}
        render={({ field }) => (
          <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
            <FormLabel
              htmlFor={`legs.${index}.reEntrySL`}
              className="cursor-pointer text-[9px] leading-[22px] font-normal"
            >
              <Checkbox
                id={`legs.${index}.reEntrySL`}
                checked={field.value.active}
                onCheckedChange={(value) =>
                  field.onChange({ ...field.value, active: value })
                }
              />
              Re-Entry (SL)
            </FormLabel>
            <FormControl>
              <div className="flex gap-3">
                <Select
                  value={field.value.type}
                  onValueChange={(value) =>
                    field.onChange({ ...field.value, type: value })
                  }
                  disabled={!field.value.active}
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
                  disabled={!field.value.active}
                  value={field.value.value}
                  onChange={(e) =>
                    field.onChange({ ...field.value, value: e.target.value })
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
        name={`legs.${index}.reEntryTP`}
        render={({ field }) => (
          <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
            <FormLabel
              htmlFor={`legs.${index}.reEntryTP`}
              className="cursor-pointer text-[9px] leading-[22px] font-normal"
            >
              <Checkbox
                id={`legs.${index}.reEntryTP`}
                checked={field.value.active}
                onCheckedChange={(value) =>
                  field.onChange({ ...field.value, active: value })
                }
              />
              Re-Entry (TP)
            </FormLabel>
            <FormControl>
              <div className="flex gap-3">
                <Select
                  value={field.value.type}
                  onValueChange={(value) =>
                    field.onChange({ ...field.value, type: value })
                  }
                  disabled={!field.value.active}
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
                  disabled={!field.value.active}
                  value={field.value.value}
                  onChange={(e) =>
                    field.onChange({ ...field.value, value: e.target.value })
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
        name={`legs.${index}.rangeBreakout`}
        render={({ field }) => (
          <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
            <FormLabel
              htmlFor={`legs.${index}.rangeBreakout`}
              className="cursor-pointer text-[9px] leading-[22px] font-normal"
            >
              <Checkbox
                id={`legs.${index}.rangeBreakout`}
                checked={field.value.active}
                onCheckedChange={(value) =>
                  field.onChange({ ...field.value, active: value })
                }
              />
              Range Breakout
            </FormLabel>
            <FormControl>
              <div className="flex gap-3">
                <Select
                  value={field.value.type}
                  onValueChange={(value) =>
                    field.onChange({ ...field.value, type: value })
                  }
                  disabled={!field.value.active}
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
                  disabled={!field.value.active}
                  value={field.value.value}
                  onChange={(e) =>
                    field.onChange({ ...field.value, value: e.target.value })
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
        name={`legs.${index}.adjustment`}
        render={({ field }) => (
          <FormItem className="flex-1 space-y-[7.05px] px-6 py-7">
            <FormLabel
              htmlFor={`legs.${index}.adjustment`}
              className="cursor-pointer text-[9px] leading-[22px] font-normal"
            >
              <Checkbox
                id={`legs.${index}.adjustment`}
                checked={field.value}
                onCheckedChange={(value) => field.onChange(!!value)}
              />
              Range Breakout
            </FormLabel>
            <FormControl>
              <div className="h-9" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
