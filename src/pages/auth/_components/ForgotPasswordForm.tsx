import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import useForgotPassword from "./use-forgot-password";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

import Icon from "@/components/Icon";
import { UserRound } from "lucide-react";
import { Link } from "react-router";

export default function ForgotPasswordForm() {
  const { form, onSubmit } = useForgotPassword();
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
            <Link to="/auth/signup" className="text-primary hover:underline">
              Sign up
            </Link>
          </p>
        </div>
        <div className="mt-6 w-full">
          <FormField
            control={form.control}
            name="contact"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-background text-sm font-bold">
                  Phone/Email
                </FormLabel>
                <FormControl>
                  <InputGroup {...field} className="bg-input py-5">
                    <InputGroupInput
                      placeholder="Enter your mail/ phone number"
                      className="text-muted-foreground"
                    />
                    <InputGroupAddon>
                      <UserRound />
                    </InputGroupAddon>
                  </InputGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="mt-4 flex justify-center md:mt-7">
            <Button
              type="submit"
              className="mt-7 w-full max-w-[355px] cursor-pointer rounded-sm bg-[#5773BF] text-base font-normal"
              size={"lg"}
              disabled={form.formState.isSubmitting || !form.formState.isValid}
            >
              Submit
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
}
