import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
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
import { Switch } from "@/components/ui/switch";
import BeforeExpiryEndDate from "./_components/BeforeExpiryEndDate";
import BeforeExpiryStartDate from "./_components/BeforeExpiryStartDate";
import CheckCondition from "./_components/CheckCondition";
import Expiry from "./_components/Expiry";
import NoEntry from "./_components/NoEntry";
import OrderType from "./_components/OrderType";
import OverallStopLoss from "./_components/OverallStopLoss";
import OverallTarget from "./_components/OverallTarget";
import SLReEntry from "./_components/SLReEntry";
import StartTime from "./_components/StartTime";
import StrategyFeature from "./_components/StrategyFeature";
import TargetReEntry from "./_components/TargetReEntry";
import Type from "./_components/Type";
import useStrategyBuilder from "./_components/use-strategy-builder";

export default function StrategyBuilder() {
  const { form, onSubmit } = useStrategyBuilder();

  return (
    <main>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          {/* <TopBar /> */}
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
                            <SelectItem
                              value="option1"
                              className="cursor-pointer"
                            >
                              Option 1
                            </SelectItem>
                            <SelectItem
                              value="option2"
                              className="cursor-pointer"
                            >
                              Option 2
                            </SelectItem>
                            <SelectItem
                              value="option3"
                              className="cursor-pointer"
                            >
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
                            <SelectItem
                              value="option1"
                              className="cursor-pointer"
                            >
                              Option 1
                            </SelectItem>
                            <SelectItem
                              value="option2"
                              className="cursor-pointer"
                            >
                              Option 2
                            </SelectItem>
                            <SelectItem
                              value="option3"
                              className="cursor-pointer"
                            >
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

          {/* <TimeAndMTMSettings /> */}
          <section>
            <div className="mt-1.5 grid grid-cols-12 gap-1.5 px-5">
              <div className="bg-card col-span-7 rounded-xl border-2 p-7">
                <h3 className="text-symbol-xs font-medium">Time Settings</h3>
                <div className="mt-[35px] flex items-end gap-[38.29px]">
                  <FormField
                    control={form.control}
                    name="strategyFeature"
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-[7.05px]">
                        <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                          Strategy Feature
                        </FormLabel>
                        <FormControl>
                          <StrategyFeature field={field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="Immediate"
                    render={({ field }) => (
                      <FormItem className="flex flex-1 items-center gap-2 space-y-[7.05px]">
                        <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                          Immediate
                        </FormLabel>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            className="h-3 w-7 cursor-pointer"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="mt-[25px] flex justify-between">
                  <FormField
                    control={form.control}
                    name="startTime"
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-1.5">
                        <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                          Start Time
                        </FormLabel>
                        <FormControl>
                          <StartTime field={field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="endTime"
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-1.5">
                        <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                          End Time
                        </FormLabel>
                        <FormControl>
                          <StartTime field={field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="checkConditionTime"
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-1.5">
                        <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                          Check condition next day after (Time)
                        </FormLabel>
                        <FormControl>
                          <CheckCondition field={field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="mt-[24.83px] grid grid-cols-2 gap-[31px]">
                  <FormField
                    control={form.control}
                    name="expiry"
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-1.5">
                        <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                          Expiry
                        </FormLabel>
                        <FormControl>
                          <Expiry field={field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-1.5">
                        <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                          Type
                        </FormLabel>
                        <FormControl>
                          <Type field={field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="beforeExpiryStartDate"
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-1.5">
                        <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                          Day Before Expiry (Start Date)
                        </FormLabel>
                        <FormControl>
                          <BeforeExpiryStartDate field={field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="beforeExpiryEndDate"
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-1.5">
                        <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                          Day Before Expiry (End Date)
                        </FormLabel>
                        <FormControl>
                          <BeforeExpiryEndDate field={field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
              <div className="bg-card col-span-5 rounded-xl border-2 p-7">
                <h3 className="text-symbol-xs font-medium">
                  Overall MTM Settings
                </h3>

                <div className="mt-[35px] grid grid-cols-3 items-center gap-[25px]">
                  <FormField
                    control={form.control}
                    name="overallTarget"
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-1.5">
                        <div className="flex gap-[11.01px]">
                          <Checkbox
                            id="target"
                            className="border-primary cursor-pointer border-2"
                          />

                          <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                            Overall Target
                          </FormLabel>
                        </div>

                        <FormControl>
                          <OverallTarget field={field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="targetReEntry"
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-1.5">
                        <div className="flex gap-[11.01px]">
                          <Checkbox
                            id="target"
                            className="border-primary cursor-pointer border-2"
                          />

                          <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                            Target Re-entry
                          </FormLabel>
                        </div>
                        <FormControl>
                          <TargetReEntry field={field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="slReEntry"
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-1.5">
                        <div className="flex gap-[11.01px]">
                          <Checkbox
                            id="target"
                            className="border-primary cursor-pointer border-2"
                          />

                          <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                            SL Re-entry
                          </FormLabel>
                        </div>
                        <FormControl>
                          <SLReEntry field={field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="mt-[35px] grid grid-cols-3 items-center gap-[25px]">
                  <FormField
                    control={form.control}
                    name="overallStopLoss"
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-1.5">
                        <div className="flex gap-[11.01px]">
                          <Checkbox
                            id="target"
                            className="border-primary cursor-pointer border-2"
                          />

                          <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                            Overall stoploss
                          </FormLabel>
                        </div>
                        <FormControl>
                          <OverallStopLoss field={field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="mt-[35px] grid grid-cols-3 items-center gap-[25px]">
                  <FormField
                    control={form.control}
                    name="noEntry"
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-1.5">
                        <div className="flex gap-[11.01px]">
                          <Checkbox
                            id="target"
                            className="border-primary cursor-pointer border-2"
                          />

                          <FormLabel className="text-[10px] leading-normal font-medium text-[#6C6C6C]">
                            No Entry
                          </FormLabel>
                        </div>
                        <FormControl>
                          <NoEntry field={field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </div>
          </section>
        </form>
      </Form>{" "}
    </main>
  );
}
