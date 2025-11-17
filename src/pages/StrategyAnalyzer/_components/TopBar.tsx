export default function TopBar() {
  return (
    <section>
      <div className="flex flex-col items-center gap-[5px] px-5 xl:flex-row">
        <div className="bg-card w-full shrink-0 rounded-[7px] border xl:max-w-[255px]">
          <p className="px-5 py-2 text-sm leading-[22px] font-semibold">
            Iron Condor
          </p>
        </div>

        <div className="bg-card flex w-full shrink-0 flex-col gap-4 rounded-[7px] border px-[13px] py-2 xl:flex-1 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex w-full flex-col justify-between gap-4 sm:flex-row sm:items-center xl:max-w-[390px]">
            <div className="flex gap-[7px] sm:items-center">
              <p className="text-sm leading-[22px] font-semibold">Max Profit</p>

              <p className="rounded-[3px] bg-[#CEF3D8] px-2 py-[3px] text-sm text-[13px] leading-normal font-normal text-[#2FCA58]">
                +138(+12%)
              </p>
            </div>

            <div className="flex items-center gap-[7px]">
              <p className="text-sm leading-[22px] font-semibold">Max Loss</p>

              <p className="rounded-[3px] bg-[#EFCCCC] px-2 py-[3px] text-sm text-[13px] leading-normal font-normal text-[#FF5050]">
                -353(-0.24%)
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row">
            <div className="flex items-center gap-[7px]">
              <p className="text-sm leading-[22px] font-semibold">Breakeven</p>

              <div className="flex items-center gap-3 rounded-[3px] bg-[#000000] px-1.5 py-1 text-[10px] leading-normal font-normal text-[#FFFFFF]">
                <p>Target</p>
                <p className="rounded-[2px] bg-[#282828] px-[7px] py-px">
                  Expiry
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-normal">
                24005 <span className="text-[#2FCA58]">(+1.0%)</span>, 25745{" "}
                <span className="text-[#2FCA58]">(+4.0%)</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
