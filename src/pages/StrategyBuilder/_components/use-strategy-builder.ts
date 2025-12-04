import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { string, z } from "zod";

const formSchema = z.object({
  // Top bar
  strategyName: z.string().min(1, "Strategy name is required"),
  strategyDescription: z.string().min(1, "Description is required"),
  orderType: z.enum(["MIS", "CNC"], {
    message: "Please select a valid order type",
  }),
  instruments: z.string().min(1, "Instruments are required"),
  underlying: z.string().min(1, "Underlying is required"),

  // Time Settings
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

  // MTM Settings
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

  // Configure Leg
  segments: z.enum(["OPT", "FUT"], {
    message: "Please select a valid segment",
  }),
  positions: z.enum(["BUY", "SELL"], {
    message: "Please select a valid position",
  }),
  optionType: z.enum(["CE", "PE"], {
    message: "Please select a valid option type",
  }),
  quantity: z.number().min(1, "Lots must be at least 1"),
  configureLegExpiry: z.string(),
  strikeType: z.string(),
  strikeCriteria: z.string(),

  // Legs Settings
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
      positions: z.enum(["BUY", "SELL"], {
        message: "Please select a valid position",
      }),
      optionType: z.enum(["CE", "PE"], {
        message: "Please select a valid option type",
      }),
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

      // |Add adjustment settings here
      adjustment: z.boolean(),
      adjustmentOption: z
        .enum(
          [
            "roll-tested-wing",
            "hedge-on-big-loss",
            "convert-to-butterfly",
            "weekly-roll-to-next-expiry",
            "lock-profit-&-trail",
          ],
          {
            message: "Please select a valid adjustment option",
          },
        )
        .optional(),
      adjustments: z
        .array(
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
            positions: z.enum(["BUY", "SELL"], {
              message: "Please select a valid position",
            }),
            optionType: z.enum(["CE", "PE"], {
              message: "Please select a valid option type",
            }),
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
          }),
        )
        .optional(),
    }),
  ),

  // Smart Margin Execution
  sellDelay: z
    .object({
      enabled: z.boolean(),
      delaySeconds: z.number().min(0, "Delay must be at least 0 seconds"),
    })
    .optional(),

  // Days to Execute
  daysExecute: z
    .object({
      allDays: z.boolean(),
      monday: z.boolean(),
      tuesday: z.boolean(),
      wednesday: z.boolean(),
      thursday: z.boolean(),
      friday: z.boolean(),
      saturday: z.boolean(),
      sunday: z.boolean(),
    })
    .transform((data) => {
      if (data.allDays) {
        return {
          ...data,
          monday: true,
          tuesday: true,
          wednesday: true,
          thursday: true,
          friday: true,
          saturday: true,
          sunday: true,
        };
      }
      return data;
    })
    .optional(),

  // Profit Management System
  profit: z
    .object({
      enabled: z.boolean(),
      lockProfile: z.enum(["lock-first", "lock-all"], {
        message: "Please select a valid lock profile option",
      }),
      profitReaches: z.string().min(1, "Profit reaches is required"),
      lockProfitAt: z.string().min(1, "Lock profit at is required"),
      increaseInProfit: z.string().min(1, "Increase in profit is required"),
      trailMinimumProfit: z.string().min(1, "Trail minimum profit is required"),
    })
    .optional(),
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
      quantity: 22000,
      configureLegExpiry: "",
      strikeType: "",
      strikeCriteria: "",
      squareOfOneLeg: false,
      squareOfAllLeg: false,
      moveSLtoCost: false,
      waitAndTrade: false,
      reEntryExecutive: false,
      rangeBreakout: false,
      squareOffOnError: false,
      legs: [],
      sellDelay: {
        enabled: false,
        delaySeconds: 0,
      },
      daysExecute: {
        allDays: false,
        monday: false,
        tuesday: false,
        wednesday: false,
        thursday: false,
        friday: false,
        saturday: false,
        sunday: false,
      },
      profit: {
        enabled: false,
        lockProfile: "lock-first",
        profitReaches: "",
        lockProfitAt: "",
        increaseInProfit: "",
        trailMinimumProfit: "",
      },
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: StrategyBuilderFormData) {
    // Do something with the form values.
    console.log(values);
  }

  return { form, onSubmit };
}
