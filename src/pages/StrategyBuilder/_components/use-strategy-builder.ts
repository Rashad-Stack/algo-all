import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  strategyName: z.string().min(1, "Strategy name is required"),
  strategyDescription: z.string().min(1, "Description is required"),
  orderType: z.enum(["MIS", "CNC"], {
    message: "Please select a valid order type",
  }),
  instruments: z.string().min(1, "Instruments are required"),
  underlying: z.string().min(1, "Underlying is required"),
  strategyFeature: z.enum(["INTRADAY", "POSITIONAL"], {
    message: "Please select a valid strategy feature",
  }),
  Immediate: z.boolean(),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  checkConditionTime: z.string().optional(),
  expiry: z.string().optional(),
  type: z.string().optional(),
  beforeExpiryStartDate: z.string().optional(),
  beforeExpiryEndDate: z.string().optional(),
  overallTarget: z
    .number()
    .min(0, "Overall target must be at least 0")
    .optional(),
  targetReEntry: z.boolean().optional(),
  slReEntry: z.boolean().optional(),
  overallStopLoss: z
    .number()
    .min(0, "Overall stop loss must be at least 0")
    .optional(),
  noEntry: z.boolean().optional(),
});

// Export the inferred type
export type StrategyBuilderFormData = z.infer<typeof formSchema>;

export default function useStrategyBuilder() {
  // 1. Define your form.
  const form = useForm<StrategyBuilderFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      strategyName: "",
      strategyDescription: "",
      orderType: "MIS",
      instruments: "",
      underlying: "",
      strategyFeature: "INTRADAY",
      Immediate: false,
      startTime: "",
      endTime: "",
      checkConditionTime: "",
      expiry: "",
      type: "",
      beforeExpiryStartDate: "",
      beforeExpiryEndDate: "",
      overallTarget: undefined,
      targetReEntry: false,
      slReEntry: false,
      overallStopLoss: undefined,
      noEntry: false,
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: StrategyBuilderFormData) {
    // Do something with the form values.
    console.log(values);
  }

  return { form, onSubmit };
}
