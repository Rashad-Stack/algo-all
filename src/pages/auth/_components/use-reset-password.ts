import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z
  .object({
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

export default function useResetPassword() {
  const navigate = useNavigate();

  const [type, setType] = useState({
    password: true,
    confirmPassword: true,
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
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
    console.log("🚀 ~ use-reset-password.ts:43 ~ onSubmit ~ values:", values);

    const toastId = toast.loading("Updating your password...");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("Password updated successfully!", { id: toastId });
      form.reset();
      navigate("/auth/signin");
    } catch (error) {
      const err = error as Error;
      console.error(err);
      toast.error(err.message || "Failed to update password.", { id: toastId });
    } finally {
      toast.dismiss(toastId);
    }
  }

  return { form, onSubmit, type, togglePasswordVisibility };
}
