import { Outlet } from "react-router";

export default function TabContent() {
  return (
    <section className="mt-[25px] flex w-full flex-1 flex-col gap-4 px-5 sm:mt-[50px]">
      <Outlet />
    </section>
  );
}
