import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import useModal from "./Modal/useModal";

export function SiteHeader() {
  const { getParams } = useModal();
  const path = getParams("path");
  const title = path?.split("-").join(" ") || "Dashboard";

  return (
    <header className="sticky top-0 flex h-(--header-height) shrink-0 items-center gap-2 border-b border-[#C1C6D3] transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex h-full w-full items-center gap-1 rounded-t-lg bg-[#E6EDFF] px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 bg-[#C1C6D3] data-[orientation=vertical]:h-4"
        />
        <h1 className="text-base font-medium capitalize">{title}</h1>
      </div>
    </header>
  );
}
