import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import useLogin from "./use-login";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

import Icon from "@/components/Icon";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { Link } from "react-router";

export default function SigninForm() {
  const { form, onSubmit, type, togglePasswordVisibility } = useLogin();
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
        <div className="mt-20 w-full">
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-background text-sm font-bold">
                  Username
                </FormLabel>
                <FormControl>
                  <InputGroup {...field} className="bg-input py-5">
                    <InputGroupInput
                      placeholder="Enter your username"
                      className="text-muted-foreground"
                    />
                    <InputGroupAddon>
                      <Mail />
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
                      type={type.password ? "text" : "password"}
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

          <div className="mt-2.5 flex items-center justify-between">
            <FormField
              control={form.control}
              name="rememberMe"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <InputGroup
                      {...field}
                      className="text-muted-foreground cursor-pointer gap-2 border-none shadow-none"
                    >
                      <Checkbox id="rememberMe" className="cursor-pointer" />
                      <Label
                        htmlFor="rememberMe"
                        className="text-muted-foreground cursor-pointer text-sm font-normal"
                      >
                        Remember me
                      </Label>
                    </InputGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Link
              to="/auth/forgot-password"
              className="text-primary text-sm font-normal hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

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
    </Form>
  );
}
