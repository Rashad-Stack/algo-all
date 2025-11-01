import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import useChoosePlatform from "./use-choose-platform";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

import Icon from "@/components/Icon";
import { cn } from "@/lib/utils";
import { Link } from "react-router";

export default function ChoosePlatformForm() {
  const { form, onSubmit } = useChoosePlatform();

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="rounded-[50px] border border-[#404040] bg-[radial-gradient(62.62%_72.6%_at_50.09%_0%,rgba(49,48,48,0.50)_0%,rgba(49,48,48,0.10)_100%)] p-6 shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] max-sm:mt-4 max-sm:px-4 md:min-w-[531px]"
      >
        <div className="flex w-full flex-col items-center">
          <Icon src="/icons/logo.svg" />
          <h2 className="text-background text-symbol-xl -mt-6 font-bold">
            Welcome to <span className="text-secondary">ALGO</span>
            <span className="text-primary"> all</span>
          </h2>
          <p className="text-background mt-2 text-center text-sm font-normal">
            Don't have an account?{" "}
            <Link to="/auth" className="text-primary hover:underline">
              Sign up
            </Link>
          </p>

          <p className="text-background mt-[18px] text-center text-sm font-normal">
            Choose your platform
          </p>
        </div>

        <div className="mt-20 w-full">
          <FormField
            control={form.control}
            name="platform"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="grid grid-cols-4 sm:grid-cols-5"
                  >
                    {platforms.map((platform) => (
                      <div
                        key={platform.value}
                        className="flex items-center space-x-2"
                      >
                        <RadioGroupItem
                          value={platform.value}
                          id={platform.value}
                          className="sr-only"
                        />
                        <label
                          htmlFor={platform.value}
                          className={cn(
                            "cursor-pointer rounded-[10px] border bg-[radial-gradient(62.62%_72.6%_at_50.09%_0%,rgba(49,48,48,0.50)_0%,rgba(49,48,48,0.10)_100%)] shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] transition-all duration-200",
                            field.value === platform.value
                              ? "border-primary bg-primary/10"
                              : "border-transparent bg-white/5",
                          )}
                        >
                          <img
                            src={platform.image}
                            alt={platform.label}
                            className="m-3 size-12 overflow-hidden rounded-lg object-contain"
                          />
                        </label>
                      </div>
                    ))}
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="mt-20 flex justify-center">
            <Button
              type="submit"
              className="mt-7 w-full max-w-[355px] cursor-pointer rounded-sm bg-[#5773BF] text-base font-normal"
              size={"lg"}
              disabled={form.formState.isSubmitting || !form.formState.isValid}
            >
              Continue
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
}

const platforms = [
  {
    value: "groww",
    label: "Groww",
    image: "/images/groww.png",
  },
  {
    value: "zerodha",
    label: "Zerodha",
    image: "/images/zerodha.png",
  },
  {
    value: "indmoney",
    label: "Indmoney",
    image: "/images/indmoney.svg",
  },
  {
    value: "angelone",
    label: "Angel One",
    image: "/images/angelone.png",
  },
  {
    value: "fyers",
    label: "Fyers",
    image: "/images/fyers.png",
  },
];
