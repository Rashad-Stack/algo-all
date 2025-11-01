import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z.object({
  contact: z
    .union([
      z.string().min(10, {
        message: "Phone must be at least 10 characters.",
      }),
      z.email("Please enter a valid email address."),
    ])
    .optional(),
});

export default function useForgotPassword() {
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      contact: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("🚀 ~ use-signup.ts:43 ~ onSubmit ~ values:", values);

    const toastId = toast.loading("Sending password reset otp...");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("Password reset otp sent successfully!", { id: toastId });
      form.reset();
      navigate("/auth/verify-otp", { state: { contact: values.contact } });
    } catch (error) {
      const err = error as Error;
      console.error(err);
      toast.error(err.message || "Failed to send password reset otp.", {
        id: toastId,
      });
    } finally {
      toast.dismiss(toastId);
    }
  }

  return { form, onSubmit };
}
