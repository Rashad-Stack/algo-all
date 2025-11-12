import { Outlet } from "react-router";

export default function TabContent() {
  return (
    <div className="mt-[25px] flex w-full flex-1 flex-col gap-4 px-5 sm:mt-[50px]">
      <Outlet />
    </div>
  );
}
