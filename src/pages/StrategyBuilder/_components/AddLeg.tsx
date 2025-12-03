import { Button } from "@/components/ui/button";
import { type UseFieldArrayAppend, type UseFormReturn } from "react-hook-form";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

export default function AddLeg({
  form,
  append,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
  append: UseFieldArrayAppend<StrategyBuilderFormData, "legs">;
}) {
  const quantity = form.watch("quantity");
  const positions = form.watch("positions");
  const optionType = form.watch("optionType");
  const expiryType = form.watch("configureLegExpiry") as "weekly" | "monthly";
  const strikeType = form.watch("strikeType") as "ITM" | "OTM" | "ATM";
  const strikeCriteria = form.watch("strikeCriteria") as "ITM" | "OTM" | "ATM";

  return (
    <Button
      type="button"
      className="text-primary bg-primary/30! cursor-pointer rounded-sm text-[11px] leading-[22px] font-normal"
      onClick={() =>
        append({
          strikeCriteria: strikeCriteria,
          strikeType: strikeType,
          expiryType: expiryType,
          quantity: quantity.toString(),
          positions: positions,
          optionType: optionType,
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
