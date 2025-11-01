import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z.object({
  username: z.string().min(1, { message: "Username is required." }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters." }),
  rememberMe: z.boolean().optional(),
});

export default function useLogin() {
  const [type, setType] = useState({
    password: true,
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const togglePasswordVisibility = (field: "password") => {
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
