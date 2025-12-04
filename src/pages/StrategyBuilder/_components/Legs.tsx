import { Badge } from "@/components/ui/badge";
import {
  type FieldArrayWithId,
  type UseFieldArrayAppend,
  type UseFieldArrayRemove,
  type UseFormReturn,
} from "react-hook-form";
import type { StrategyBuilderFormData } from "./use-strategy-builder";

import Icon from "@/components/Icon";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Adjustment from "./Adjustment";
import LegsTopBar from "./LegsTopBar";
import StrategyConfigPanel from "./StrategyConfigPanel";
import StrategyFeatures from "./StrategyFeatures";

export default function Legs({
  form,
  fields,
  append,
  remove,
}: {
  form: UseFormReturn<StrategyBuilderFormData>;
  fields: FieldArrayWithId<StrategyBuilderFormData, "legs", "id">[];
  append: UseFieldArrayAppend<StrategyBuilderFormData, "legs">;
  remove: UseFieldArrayRemove;
}) {
  return (
    <section className="px-5">
      <div className="bg-primary/30 border-primary/20 rounded-xl border-2">
        <div className="flex items-center gap-2 px-7 pt-7">
          <h3 className="text-sm leading-[100%] font-medium">Legs</h3>
          <Badge className="bg-primary/30 w-[33px] px-3.5 py-[3px] text-[10px] text-[#482A09]">
            6
          </Badge>
        </div>

        <LegsTopBar form={form} />

        <Accordion type="single" collapsible className="px-7">
          {fields &&
            fields.length > 0 &&
            fields.map((_, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="bg-primary/40 cursor-pointer px-4.5 hover:no-underline">
                  L{index + 1}
                  <div className="flex w-full items-center justify-end gap-2">
                    <button
                      type="button"
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Add your edit logic here
                      }}
                    >
                      <Icon src="/icons/pen.svg" />
                    </button>
                    <button
                      type="button"
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        remove(index);
                      }}
                    >
                      <Icon src="/icons/trash.svg" />
                    </button>
                    <button
                      type="button"
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Add your copy logic here
                        append(fields[index]);
                      }}
                    >
                      <Icon src="/icons/copy.svg" />
                    </button>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="rounded-[6px] bg-transparent">
                  <StrategyConfigPanel form={form} index={index} />
                  <StrategyFeatures form={form} index={index} />
                  <Adjustment form={form} index={index} />
                </AccordionContent>
              </AccordionItem>
            ))}
        </Accordion>
      </div>
    </section>
  );
}
