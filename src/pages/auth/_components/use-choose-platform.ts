import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z.object({
  platform: z.string().min(1, { message: "Platform is required." }),
});

export default function useChoosePlatform() {
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      platform: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("🚀 ~ use-signup.ts:43 ~ onSubmit ~ values:", values);

    const toastId = toast.loading("Creating your account...");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("Account created successfully!", { id: toastId });
      navigate("/dashboard");
      form.reset();
    } catch (error) {
      const err = error as Error;
      console.error(err);
      toast.error(err.message || "Failed to create account.", { id: toastId });
    } finally {
      toast.dismiss(toastId);
    }
  }

  return { form, onSubmit };
}
