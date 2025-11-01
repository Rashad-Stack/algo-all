import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function ResendOtp() {
  async function handleResend() {
    const toastId = toast.loading("Resending OTP...");
    try {
      const promise = new Promise((resolve) => setTimeout(resolve, 2000));
      await promise;

      toast.success("OTP resent successfully!", { id: toastId });
    } catch (error) {
      const err = error as Error;
      console.error(err);
      toast.error(err.message || "Failed to resend OTP", { id: toastId });
    } finally {
      toast.dismiss(toastId);
    }
  }

  return (
    <Button
      type="button"
      variant={"link"}
      className="text-primary m-0 cursor-pointer p-0 text-base font-normal underline"
      onClick={handleResend}
    >
      Resend Code
    </Button>
  );
}
