import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import useContact from "./use-contact";

export default function ContactForm() {
  const { form, onSubmit } = useContact();

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex-1 max-sm:mt-[72px]"
      >
        <div className="space-y-[9px]">
          <h3 className="text-2xl leading-8 font-normal tracking-[-0.6px] text-[#202937]">
            Send us a Message
          </h3>
          <p className="text-[13.672px] leading-5 font-normal text-[#65758B]">
            Fill out the form below and we'll get back to you as soon as
            possible
          </p>
        </div>

        <div className="mt-[27px] grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm leading-5 font-normal text-[#202937]">
                  Name *
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Your full name"
                    {...field}
                    className="h-12 rounded-[6px] border-[#E2E8F0] leading-normal placeholder:text-[15.75px] placeholder:font-normal placeholder:text-[#657588]"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm leading-5 font-normal text-[#202937]">
                  Email *
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="your@email.com"
                    {...field}
                    className="h-12 rounded-[6px] border-[#E2E8F0] leading-normal placeholder:text-[15.75px] placeholder:font-normal placeholder:text-[#657588]"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem className="col-span-full">
                <FormLabel className="text-sm leading-5 font-normal text-[#202937]">
                  Subject *
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="How can we help you?"
                    {...field}
                    className="h-12 rounded-[6px] border-[#E2E8F0] leading-normal placeholder:text-[15.75px] placeholder:font-normal placeholder:text-[#657588]"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem className="col-span-full">
                <FormLabel className="text-sm leading-5 font-normal text-[#202937]">
                  Message *
                </FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Tell us more about your inquiry..."
                    {...field}
                    className="h-[118px] resize-none rounded-[6px] border-[#E2E8F0] leading-normal placeholder:text-[15.75px] placeholder:font-normal placeholder:text-[#657588]"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button
          size="lg"
          className={cn(
            "mt-6 flex h-[46px] w-full cursor-pointer items-center gap-4 bg-[linear-gradient(98deg,#FF7F0F_0%,#FF9A42_100%)] text-sm leading-5 font-normal text-white shadow-none",
          )}
        >
          <span>Send Message</span>
          <Icon src="/icons/send.svg" className="size-4" />
        </Button>
      </form>
    </Form>
  );
}
