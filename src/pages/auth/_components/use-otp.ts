import useModal from "@/components/Modal/useModal";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z.object({
  otp: z
    .string()
    .min(6, {
      message: "OTP must be at least 6 characters.",
    })
    .max(6, {
      message: "OTP must be at most 6 characters.",
    }),
});

export default function useOtp() {
  const { getParams } = useModal();
  const navigate = useNavigate();
  const { state } = useLocation();
  const contact = state?.contact;
  const redirect = getParams("redirect");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      otp: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("🚀 ~ use-otp.ts:27 ~ onSubmit ~ values:", values, contact);

    const toastId = toast.loading("Verifying otp...");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("OTP verified successfully!", { id: toastId });
      form.reset();
      if (redirect) {
        navigate(redirect as string);
        return;
      }

      navigate("/auth/reset-password", { state });
    } catch (error) {
      const err = error as Error;
      console.error(err);
      toast.error(err.message || "Failed to verify OTP.", { id: toastId });
    } finally {
      toast.dismiss(toastId);
    }
  }

  return { form, onSubmit };
}
