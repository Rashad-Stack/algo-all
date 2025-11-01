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
import { Eye, EyeOff, LockKeyhole, UserRound } from "lucide-react";
import { Link } from "react-router";
import useSignup from "./use-signup";

export default function SignupForm() {
  const { form, onSubmit, type, togglePasswordVisibility } = useSignup();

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

          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-background text-sm font-bold">
                  First Name
                </FormLabel>
                <FormControl>
                  <InputGroup {...field} className="bg-input py-5">
                    <InputGroupInput
                      placeholder="Enter your first name"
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

          <FormField
            control={form.control}
            name="lastName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-background text-sm font-bold">
                  Last Name
                </FormLabel>
                <FormControl>
                  <InputGroup {...field} className="bg-input py-5">
                    <InputGroupInput
                      placeholder="Enter your last name"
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

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-background text-sm font-bold">
                  Password
                </FormLabel>
                <FormControl>
                  <InputGroup {...field} className="bg-input py-5">
                    <InputGroupInput
                      placeholder="Enter your password"
                      type={type.confirmPassword ? "text" : "password"}
                      className="text-muted-foreground"
                    />
                    <InputGroupAddon>
                      <LockKeyhole />
                    </InputGroupAddon>
                    <InputGroupAddon align="inline-end">
                      <Button
                        variant={"link"}
                        type="button"
                        className="text-muted-foreground cursor-pointer"
                        onClick={() => togglePasswordVisibility("password")}
                      >
                        {type.password ? <EyeOff /> : <Eye />}
                      </Button>
                    </InputGroupAddon>
                  </InputGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-background text-sm font-bold">
                  Confirm Password
                </FormLabel>
                <FormControl>
                  <InputGroup {...field} className="bg-input py-5">
                    <InputGroupInput
                      placeholder="Re-Enter your password"
                      type={type.confirmPassword ? "text" : "password"}
                      className="text-muted-foreground"
                    />
                    <InputGroupAddon>
                      <LockKeyhole />
                    </InputGroupAddon>
                    <InputGroupAddon align="inline-end">
                      <Button
                        variant={"link"}
                        type="button"
                        onClick={() =>
                          togglePasswordVisibility("confirmPassword")
                        }
                        className="text-muted-foreground cursor-pointer"
                      >
                        {type.confirmPassword ? <EyeOff /> : <Eye />}
                      </Button>
                    </InputGroupAddon>
                  </InputGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex justify-center">
            <Button
              type="submit"
              className="mt-7 w-full max-w-[355px] cursor-pointer rounded-sm bg-[#5773BF] text-base font-normal"
              size={"lg"}
              disabled={form.formState.isSubmitting || !form.formState.isValid}
            >
              Sign Up
            </Button>
          </div>
        </div>
      </form>
      <p className="text-muted-foreground mx-auto mt-6.5 text-center text-sm font-normal max-sm:max-w-[350px]">
        By signing up, you agree to our&nbsp;
        <Link to={"#"} className="text-primary underline">
          Terms of Service
        </Link>
        &nbsp;and&nbsp;
        <Link to={"#"} className="text-primary underline">
          Privacy Policy.
        </Link>
      </p>
    </Form>
  );
}
