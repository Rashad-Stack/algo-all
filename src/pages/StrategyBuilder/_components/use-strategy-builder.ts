import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { string, z } from "zod";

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
  configureLeg: z.array(
    z.object({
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
      configureLegExpiry: z.string(),
      strikeType: z.string(),
      strikeCriteria: z.string(),
    }),
  ),
  squareOfOneLeg: z.boolean(),
  squareOfAllLeg: z.boolean(),
  moveSLtoCost: z.boolean(),
  waitAndTrade: z.boolean(),
  reEntryExecutive: z.boolean(),
  rangeBreakout: z.boolean(),
  squareOffOnError: z.boolean(),
  legs: z.array(
    z.object({
      strikeCriteria: z.enum(["ITM", "OTM", "ATM"], {
        message: "Please select a valid duration",
      }),
      strikeType: z.enum(["ITM", "OTM", "ATM"], {
        message: "Please select a valid strike type",
      }),
      expiryType: z.enum(["weekly", "monthly"], {
        message: "Please select a valid expiry type",
      }),
      quantity: string().min(1, { message: "Quantity is required" }),
      ce: z.boolean().optional(),
      pe: z.boolean().optional(),
      target: z.object({
        type: z.enum(["%", "$"], {
          message: "Please select a valid target type",
        }),
        value: z.string().min(0, "Target must be at least 0"),
        active: z.boolean(),
      }),
      stoploss: z.object({
        type: z.enum(["%", "$"], {
          message: "Please select a valid stoploss type",
        }),
        value: z.string().min(0, "Stoploss must be at least 0"),
        active: z.boolean(),
      }),
      trailSL: z.object({
        type: z.enum(["%", "$"], {
          message: "Please select a valid trail SL type",
        }),
        value: z.string().min(0, "Trail SL must be at least 0"),
        active: z.boolean(),
      }),
      waitAndTrade: z.object({
        type: z.enum(["%", "$"], {
          message: "Please select a valid wait and trade type",
        }),
        value: z.string().min(0, "Wait and Trade must be at least 0"),
        active: z.boolean(),
      }),
      reEntrySL: z.object({
        type: z.enum(["%", "$"], {
          message: "Please select a valid re-entry SL type",
        }),
        value: z.string().min(0, "Re-entry SL must be at least 0"),
        active: z.boolean(),
      }),
      reEntryTP: z.object({
        type: z.enum(["%", "$"], {
          message: "Please select a valid re-entry TP type",
        }),
        value: z.string().min(0, "Re-entry TP must be at least 0"),
        active: z.boolean(),
      }),
      rangeBreakout: z.object({
        type: z.enum(["%", "$"], {
          message: "Please select a valid range breakout type",
        }),
        value: z.string().min(0, "Range Breakout must be at least 0"),
        active: z.boolean(),
      }),
      adjustment: z.boolean(),
    }),
  ),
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
      configureLeg: [
        {
          segments: "OPT",
          positions: "BUY",
          optionType: "CE",
          lots: 22000,
          configureLegExpiry: "",
          strikeType: "",
          strikeCriteria: "",
        },
      ],
      squareOfOneLeg: false,
      squareOfAllLeg: false,
      moveSLtoCost: false,
      waitAndTrade: false,
      reEntryExecutive: false,
      rangeBreakout: false,
      squareOffOnError: false,
      legs: [
        {
          strikeCriteria: "ATM",
          strikeType: "ATM",
          expiryType: "weekly",
          quantity: "22000",
          ce: true,
          pe: true,
          target: {
            type: "%",
            value: "0",
            active: true,
          },
          stoploss: {
            type: "%",
            value: "0",
            active: true,
          },
          trailSL: {
            type: "%",
            value: "0",
            active: true,
          },
          waitAndTrade: {
            type: "%",
            value: "0",
            active: true,
          },
          reEntrySL: {
            type: "%",
            value: "0",
            active: true,
          },
          reEntryTP: {
            type: "%",
            value: "0",
            active: true,
          },
          rangeBreakout: {
            type: "%",
            value: "0",
            active: true,
          },
          adjustment: true,
        },
      ],
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: StrategyBuilderFormData) {
    // Do something with the form values.
    console.log(values);
  }

  return { form, onSubmit };
}
