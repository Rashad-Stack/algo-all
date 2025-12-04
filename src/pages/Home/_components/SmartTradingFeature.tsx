import Icon from "@/components/Icon";
import { Link } from "react-router";

export default function SmartTradingFeature() {
  return (
    <section id="features">
      <div className="container mx-auto py-20.5 max-2xl:px-4 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-center text-4xl leading-10 font-normal sm:text-5xl">
            Powerful Features for
            <span className="text-primary"> Smart Trading</span>
          </h1>

          <p className="mt-7.5 text-center text-xl leading-7.5 text-[#65758B] sm:mt-7">
            Everything you need to create, test, and deploy winning trading
            strategies in one comprehensive platform.
          </p>
        </div>

        <div className="mt-17 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-xl p-6 shadow-md">
              <div className="grid size-fit shrink-0 place-items-center rounded-xl bg-[#F3F4F6] p-3">
                <Icon src={feature.icon} className="size-6" />
              </div>

              <h3 className="mt-5.5 text-xl leading-7 font-normal tracking-[-0.5px] text-[#202937]">
                {feature.title}
              </h3>

              <p className="mt-[27px] text-sm leading-5 text-[#65758B]">
                {feature.description}
              </p>
              <Link
                to={"/"}
                className="text-primary mt-[25px] flex items-center gap-3 text-sm leading-5 font-normal hover:underline"
              >
                <span>Learn More</span>{" "}
                <Icon src="/icons/right-top.svg" className="size-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    title: "Custom Strategies",
    description:
      "Build and deploy your own trading algorithms with our intuitive strategy builder. No coding required.",
    icon: "/icons/stack.svg",
  },

  {
    title: "Algo All Language",
    description:
      "Use our proprietary programming language designed specifically for algorithmic trading strategies.",
    icon: "/icons/code-block.svg",
  },

  {
    title: "AI Chatbot",
    description:
      "Get instant help and strategy suggestions from our AI-powered trading assistant available 24/7.",
    icon: "/icons/bot.svg",
  },
  {
    title: "Performance Analytics",
    description:
      "Track your strategies with detailed metrics, backtesting results, and real-time performance data.",
    icon: "/icons/stats.svg",
  },
  {
    title: "Community Interaction",
    description:
      "Connect with fellow traders, share strategies, and learn from the best in our vibrant community.",
    icon: "/icons/users.svg",
  },
  {
    title: "Pre-built Strategies",
    description:
      "Access our library of proven trading strategies created by experts and top-performing traders.",
    icon: "/icons/chip.svg",
  },
];
