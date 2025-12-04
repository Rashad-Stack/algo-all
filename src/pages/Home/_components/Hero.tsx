import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";

export default function Hero() {
  return (
    <section className="min-h-[calc(100vh-80px)] bg-[#18212D] bg-[url('/images/home-hero.svg')] bg-cover bg-center">
      <div className="container mx-auto grid min-h-[calc(100vh-80px)] place-content-center py-5 max-2xl:px-4">
        <h2 className="text-normal text-symbol-xl max-w-[868px] text-center text-white sm:text-7xl">
          Advanced Stock Trading Strategies
        </h2>
        <p className="mt-[11px] max-w-[895px] text-center leading-8 text-white sm:text-2xl sm:leading-9 sm:font-light">
          Revolutionize your trading with AI- powered strategies, custom
          algorithms, and real-time performance analytics. Join thousands of
          traders maximizing their potential with our comprehensive platform.
        </p>

        <div className="mt-4 flex flex-col items-center justify-center gap-4 sm:mt-9 sm:flex-row">
          <Link to="/auth">
            <Button
              size={"lg"}
              className="flex cursor-pointer items-center gap-4 rounded-[6px] text-sm font-normal"
            >
              <span> Start Trading Now</span> <Icon src="/icons/right-sm.svg" />
            </Button>
          </Link>

          <a href="#features">
            <Button
              variant={"outline"}
              className="text-primary border-primary cursor-pointer rounded-[6px] border-2 bg-transparent! text-sm font-normal"
            >
              Learn More
            </Button>
          </a>
        </div>

        <div className="mx-auto mt-12 flex w-full max-w-xl flex-col justify-between gap-8 sm:flex-row">
          <div className="text-center">
            <h1 className="text-primary text-4xl">50K+</h1>
            <p className="text-center text-base font-normal text-white">
              Active Traders
            </p>
          </div>

          <div className="text-center">
            <h1 className="text-primary text-4xl">$2B+</h1>
            <p className="text-center text-base font-normal text-white">
              Total Volume
            </p>
          </div>

          <div className="text-center">
            <h1 className="text-primary text-4xl">99.9%</h1>
            <p className="text-center text-base font-normal text-white">
              Uptime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
