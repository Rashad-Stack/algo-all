import Icon from "@/components/Icon";

export default function ExpiryDate() {
  return (
    <div className="mt-10 border-t">
      <h4 className="mt-[25px] flex items-center gap-[22.52px] text-sm leading-5 font-medium">
        <Icon src="/icons/calendar-days.svg" /> <span>Expiry Date</span>
      </h4>
    </div>
  );
}
