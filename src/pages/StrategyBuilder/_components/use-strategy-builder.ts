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
  startTime: z.string(),
  endTime: z.string(),
  checkConditionTime: z.string(),
  expiry: z.string(),
  type: z.string(),
  beforeExpiryStartDate: z.string(),
  beforeExpiryEndDate: z.string(),
  overallTarget: z
    .number()
    .min(0, "Overall target must be at least 0")
    .optional(),
  targetReEntry: z.string().min(1, "Target re-entry time is required"),
  slReEntry: z.enum(["AM", "PM"], {
    message: "Please select a valid order type",
  }),
  overallStopLoss: z
    .number()
    .min(0, "Overall stop loss must be at least 0")
    .optional(),
  noEntry: z.boolean().optional(),
  segments: z.enum(["OPT", "FUT"], {
    message: "Please select a valid segment",
  }),
  positions: z.enum(["BUY", "SELL"], {
    message: "Please select a valid position",
  }),
  optionType: z.enum(["CE", "PE"], {
    message: "Please select a valid option type",
  }),
  lots: z.number().min(1, "Lots must be at least 1"),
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
      expiry: "weekly",
      type: "",
      beforeExpiryStartDate: "",
      beforeExpiryEndDate: "",
      overallTarget: undefined,
      targetReEntry: "1",
      slReEntry: "AM",
      overallStopLoss: undefined,
      noEntry: false,
      segments: "OPT",
      positions: "BUY",
      optionType: "CE",
      lots: 22000,
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: StrategyBuilderFormData) {
    // Do something with the form values.
    console.log(values);
  }

  return { form, onSubmit };
}
