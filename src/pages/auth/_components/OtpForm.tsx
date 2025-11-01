import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import useOtp from "./use-otp";

import Icon from "@/components/Icon";
import useModal from "@/components/Modal/useModal";
import { ChevronLeft } from "lucide-react";
import { Link } from "react-router";
import ResendOtp from "./ResendOtp";

export default function OtpForm() {
  const { getParams } = useModal();
  const { form, onSubmit } = useOtp();
  const redirect = getParams("redirect");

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
            Already have an account?{" "}
            <Link to="/auth/signin" className="text-primary hover:underline">
              Sign In
            </Link>
          </p>

          <p className="text-background mt-7 text-center text-sm font-normal">
            Enter the 6-digit code we sent
          </p>
        </div>
        <div className="mx-auto mt-7 flex w-full max-w-xs flex-col items-center justify-center">
          <FormField
            control={form.control}
            name="otp"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <InputOTP maxLength={6} {...field}>
                    <InputOTPGroup className="text-muted-foreground flex w-full gap-2.5">
                      <InputOTPSlot
                        index={0}
                        className="bg-input ring-primary h-[70px] w-[50px] rounded-[6px] text-6xl"
                      />
                      <InputOTPSlot
                        index={1}
                        className="bg-input ring-primary h-[70px] w-[50px] rounded-[6px] text-6xl"
                      />
                      <InputOTPSlot
                        index={2}
                        className="bg-input ring-primary h-[70px] w-[50px] rounded-[6px] text-6xl"
                      />
                      <InputOTPSlot
                        index={3}
                        className="bg-input ring-primary h-[70px] w-[50px] rounded-[6px] text-6xl"
                      />
                      <InputOTPSlot
                        index={4}
                        className="bg-input ring-primary h-[70px] w-[50px] rounded-[6px] text-6xl"
                      />
                      <InputOTPSlot
                        index={5}
                        className="bg-input ring-primary h-[70px] w-[50px] rounded-[6px] text-6xl"
                      />
                    </InputOTPGroup>
                  </InputOTP>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="mt-2.5 flex w-full items-center justify-between">
            <p className="text-muted-foreground text-base font-normal">
              Didn't receive the code?
            </p>
            <ResendOtp />
          </div>

          <div className="mt-4 flex w-full flex-col items-center justify-center gap-4 md:mt-[75px]">
            <Button
              type="submit"
              className="mt-7 w-full max-w-[355px] cursor-pointer rounded-sm bg-[#5773BF] text-base font-normal"
              size={"lg"}
              disabled={form.formState.isSubmitting || !form.formState.isValid}
            >
              <span>Verify Code </span>
              <Icon src="/icons/right.svg" className="size-6.5" />
            </Button>

            <Link
              to={redirect ? "/auth" : "/auth/forgot-password"}
              className="text-symbol-xs text-muted-foreground flex items-center font-normal"
            >
              <span>Go Back</span> <ChevronLeft size={20} strokeWidth={1} />
            </Link>
          </div>
        </div>
      </form>
    </Form>
  );
}
