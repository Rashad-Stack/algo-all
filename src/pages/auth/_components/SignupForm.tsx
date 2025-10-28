import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

import Icon from "@/components/Icon";
import { UserRound } from "lucide-react";
import { Link } from "react-router";
import useSignup from "./use-signup";

export default function SignupForm() {
  const { form, onSubmit } = useSignup();

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full max-w-[531px] rounded-[50px] border border-[#404040] bg-[radial-gradient(62.62%_72.6%_at_50.09%_0%,rgba(49,48,48,0.50)_0%,rgba(49,48,48,0.10)_100%)] p-6 shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]"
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

          <p className="text-background mt-[18px] text-center text-sm font-normal">
            Fill the sign up form to continue
          </p>
        </div>
        <div className="w-full">
          <FormField
            control={form.control}
            name="contact"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-background text-sm font-bold">
                  Phone/Email
                </FormLabel>
                <FormControl>
                  <InputGroup {...field}>
                    <InputGroupInput placeholder="Phone or Email" />
                    <InputGroupAddon>
                      <UserRound />
                    </InputGroupAddon>
                  </InputGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit">Submit</Button>
        </div>
      </form>
    </Form>
  );
}
