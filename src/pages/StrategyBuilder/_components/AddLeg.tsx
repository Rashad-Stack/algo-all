import { Button } from "@/components/ui/button";
import { useFieldArray, type UseFormReturn } from "react-hook-form";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

export default function AddLeg({
  form,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
}) {
  console.log("🚀 ~ AddLeg.tsx:11 ~ AddLeg ~ form:", form.getValues("lots"));

  const { append } = useFieldArray({
    control: form.control,
    name: "legs",
  });

  return (
    <Button
      type="button"
      className="text-primary bg-primary/30! cursor-pointer rounded-sm text-[11px] leading-[22px] font-normal"
      onClick={() =>
        append({
          strikeCriteria: "ATM",
          strikeType: "ATM",
          expiryType: "weekly",
          quantity: "22000",
          ce: true,
          pe: true,
          target: {
            type: "%",
            value: "",
            active: true,
          },
          stoploss: {
            type: "%",
            value: "",
            active: true,
          },
          trailSL: {
            type: "%",
            value: "",
            active: true,
          },
          waitAndTrade: {
            type: "%",
            value: "",
            active: true,
          },
          reEntrySL: {
            type: "%",
            value: "",
            active: true,
          },
          reEntryTP: {
            type: "%",
            value: "",
            active: true,
          },
          rangeBreakout: {
            type: "%",
            value: "",
            active: true,
          },
          adjustment: true,
        })
      }
    >
      Add Leg
    </Button>
  );
}
