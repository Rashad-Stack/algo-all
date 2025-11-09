import Icon from "@/components/Icon";

export default function UserOverview() {
  return (
    <section>
      <div className="grid grid-cols-12 gap-[31px] p-4">
        <div className="col-span-full rounded-[10px] bg-[url('/images/overview-bg.png')] bg-size-[100%_100%] bg-no-repeat sm:pr-10 xl:col-span-8">
          <div className="h-full bg-size-[auto_120%] bg-right bg-no-repeat sm:flex-row sm:justify-between md:bg-[url('/images/banner-image.png')]">
            <div className="p-10">
              <h5 className="text-symbol-xl text-secondary leading-normal font-medium">
                Welcome,
              </h5>
              <h1 className="text-secondary text-5xl leading-normal font-black sm:mt-5">
                John Doe!
              </h1>
              <p className="text-primary text-2xl font-normal sm:mt-[52.1px] sm:text-[26px]">
                Let’s make your money work smarter.
              </p>
            </div>
          </div>
        </div>

        <ul className="bg-card col-span-full rounded-[10px] p-[35px] xl:col-span-4">
          <li className="flex items-center gap-2">
            <span className="ext-xl leading-normal font-semibold">$48,423</span>
            <span className="flex items-center">
              <Icon src="/icons/arrow-up-right.svg" />
              <span className="text-symbol-xs leading-4 font-normal text-[#2FCA58]">
                5.92 ( 0.29 %)
              </span>
            </span>
          </li>

          <li className="text-muted-foreground mt-[35.29px] flex items-center justify-between text-base leading-normal font-normal">
            <span>1D Returns</span>
            <span className="text-[#2fca58]">+$287.25 (0.60%)</span>
          </li>

          <li className="text-muted-foreground mt-[25.21px] flex items-center justify-between text-base leading-normal font-normal">
            <span>Total Returns</span>
            <span className="text-[#2fca58]">+$287.25 (0.60%)</span>
          </li>

          <li className="text-muted-foreground mt-[32.27px] flex items-center justify-between text-base leading-normal font-normal">
            <span>Invested</span>
            <span className="text-foreground">$48,423</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
