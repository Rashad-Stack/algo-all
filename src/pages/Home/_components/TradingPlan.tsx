import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function TradingPlan() {
  return (
    <section id="pricing" className="bg-[#F6F8FB]">
      <div className="container mx-auto max-w-7xl py-20.5 max-2xl:px-4 sm:py-20">
        <div className="mx-auto flex max-w-[810px] flex-col items-center">
          <h1 className="text-center text-4xl leading-10 font-normal max-sm:max-w-xs sm:text-5xl">
            Choose Your
            <span className="text-primary"> Trading Plan</span>
          </h1>

          <p className="mt-7.5 text-center text-xl leading-7.5 text-[#65758B] sm:mt-7">
            Start free and scale as you grow. All plans include core features
            with advanced tools for serious traders.
          </p>
        </div>

        <div className="mt-[68px] grid gap-[19.3px] sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.title}
              className={cn(
                "flex flex-col items-center rounded-xl bg-white p-[26.25px]",
                { "border-primary relative border": plan.popular },
                { "scale-95 shadow-md": !plan.popular },
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 flex -translate-y-1/2 items-center gap-1 rounded-full bg-[#FF7F0F] px-[16.8px] py-[10.8px]">
                  <Icon src="/icons/star.svg" className="size-[16.8px]" />
                  <span className="text-[14.585px] leading-[21px] font-normal text-white">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="flex flex-col items-center">
                <h3 className="text-center text-[25.2px] leading-[33.6px] font-normal tracking-[-0.63px]">
                  {plan.title}
                </h3>
                <p className="mt-[12.6px] flex items-center text-center text-[15.881px] leading-[25.2px] font-normal text-[#65758B]">
                  <span className="text-primary text-[37.8px] leading-12 font-normal">
                    {plan.price}
                  </span>
                  {plan.time}
                </p>

                <p className="mt-[12.6px] text-center text-[16.8px] leading-[25.2px] font-normal text-[#65758B]">
                  {plan.description}
                </p>
              </div>
              <Button
                size="lg"
                className={cn(
                  "mt-[37.8px] h-[46px] w-full cursor-pointer border border-[#E2E8F0] bg-transparent! text-[#202937] shadow-none",
                  {
                    "bg-[linear-gradient(98deg,#FF7F0F_0%,#FF9A42_100%)] text-white":
                      plan.popular,
                  },
                )}
              >
                {plan.button}
              </Button>

              <ul className="mt-[25.2px] flex w-full flex-col items-start gap-[17.85px]">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-[12.6px] text-[14.585px] leading-[21px] font-normal text-[#202937]"
                  >
                    <Icon src="/icons/check.svg" className="size-[21px]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-[35.1px] text-center text-[15.75px] leading-6 font-normal text-[#65758B]">
          All plans include our core trading tools and 30-day money-back
          guarantee
        </p>
      </div>
    </section>
  );
}

const plans = [
  {
    title: "Free",
    price: "$0",
    time: "/forever",
    description: "Perfect for beginners to explore algorithmic trading",
    button: "Get Started Free",
    features: [
      "Basic strategy builder",
      "3 pre-built strategies",
      "Community access",
      "Basic performance metrics",
      "Email support",
    ],
  },

  {
    title: "Starter",
    price: "$29",
    time: "/per month",
    description: "Ideal for serious traders ready to scale their strategies",
    button: "Start Free Trial",
    features: [
      "Advanced strategy builder",
      "10+ pre-built strategies",
      "AI chatbot assistance",
      "Real-time analytics",
      "Priority support",
      "Backtesting tools",
      "Community forums",
    ],
    popular: true,
  },

  {
    title: "Pro",
    price: "$99",
    time: "/per month",
    description: "For professional traders and institutions",
    button: "Contact Sales",
    features: [
      "Unlimited custom strategies",
      "Full strategy library access",
      "Advanced AI features",
      "Professional analytics suite",
      "Dedicated account manager",
      "API access",
      "White-label solutions",
      "Custom integrations",
    ],
  },
];
