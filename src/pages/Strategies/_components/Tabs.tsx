import { cn } from "@/lib/utils";
import { NavLink } from "react-router";

export default function Tabs() {
  return (
    <section>
      <div className="flex w-full flex-1 gap-4 px-5">
        <div className="bg-card border-primary/30 flex h-[38px] w-full max-w-[468px] shrink-0 items-center gap-1 rounded-[7px] border p-0.5">
          {tabs.map((tab) => (
            <NavLink
              key={tab.name}
              to={tab.href}
              className={({ isActive }) =>
                cn(
                  "grid h-[30.71px] w-full cursor-pointer place-content-center rounded-[7px] border border-transparent text-sm font-semibold sm:w-28",
                  {
                    "bg-primary/40 border-primary/50": isActive,
                  },
                )
              }
              end
            >
              {tab.name}
            </NavLink>
          ))}
        </div>
      </div>
    </section>
  );
}

const tabs = [
  { name: "Pre-Built", href: "/dashboard/strategies?path=my-strategies" },
  { name: "Custom", href: "/dashboard/strategies/custom?path=my-strategies" },
  {
    name: "Deployed",
    href: "/dashboard/strategies/deployed?path=my-strategies",
  },
  { name: "Public", href: "/dashboard/strategies/public?path=my-strategies" },
];
