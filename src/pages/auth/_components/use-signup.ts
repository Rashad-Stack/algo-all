import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z
  .object({
    contact: z
      .union([
        z.string().min(10, {
          message: "Phone must be at least 10 characters.",
        }),
        z.email("Please enter a valid email address."),
      ])
      .optional(),
    firstName: z.string().min(1, { message: "First name is required." }),
    lastName: z.string().min(1, { message: "Last name is required." }),
    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters." }),
    confirmPassword: z
      .string()
      .min(6, { message: "Confirm Password must be at least 6 characters." }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
  });

export default function useSignup() {
  const navigate = useNavigate();

  const [type, setType] = useState({
    password: true,
    confirmPassword: true,
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      contact: "",
      firstName: "",
      lastName: "",
      password: "",
      confirmPassword: "",
    },
  });

  const togglePasswordVisibility = (field: "password" | "confirmPassword") => {
    setType((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("🚀 ~ use-signup.ts:43 ~ onSubmit ~ values:", values);

    const toastId = toast.loading("Creating your account...");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("Account created successfully!", { id: toastId });
      navigate(`/auth/verify-otp/?redirect=/dashboard`, {
        state: { contact: values.contact },
      });
      form.reset();
    } catch (error) {
      const err = error as Error;
      console.error(err);
      toast.error(err.message || "Failed to create account.", { id: toastId });
    } finally {
      toast.dismiss(toastId);
    }
  }

  return { form, onSubmit, type, togglePasswordVisibility };
}
