import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),

  email: z.string().email({
    message: "Please enter a valid email address.",
  }),

  subject: z.string().min(2, {
    message: "Subject must be at least 2 characters.",
  }),

  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
});

export default function useContact() {
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("🚀 ~ use-contact.ts:39 ~ onSubmit ~ values:", values);

    const toastId = toast.loading("Submitting your message...");
    try {
      // Simulate a successful form submission.
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Your message has been sent successfully!", {
        id: toastId,
      });
      form.reset();
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error(
        "An error occurred while submitting the form. Please try again.",
        { id: toastId },
      );
    } finally {
      toast.dismiss(toastId);
    }
  }

  return { form, onSubmit };
}
