import Icon from "@/components/Icon";

export default function ExpiryDate() {
  return (
    <div className="mt-10 border-t">
      <div className="flex items-center justify-between">
        <h4 className="mt-[25px] flex items-center gap-[22.52px] text-sm leading-5 font-medium">
          <Icon src="/icons/calendar-days.svg" /> <span>Expiry Date</span>
        </h4>
        <p className="text-[13px] leading-[22px] font-normal">
          Thu, 29 May, 1:00 PM
        </p>
        <div className="flex h-6 w-[152px] items-center justify-center rounded-[14px] bg-[#F7F7F7]">
          <p className="text-[11px] leading-5 font-normal">
            Current Date: Jun 3, 2025
          </p>
        </div>
      </div>
    </div>
  );
}
