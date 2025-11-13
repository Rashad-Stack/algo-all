import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { NavLink } from "react-router";
import Icon from "./Icon";

export function NavMain({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon?: string;
  }[];
}) {
  return (
    <SidebarGroup className="mt-6">
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu className="space-y-4">
          {items.map((item) => (
            <NavLink
              key={item.title}
              to={item.url}
              className="no-underline"
              // Remove 'end' prop to allow parent routes to stay active
            >
              {({ isActive }) => (
                <SidebarMenuItem>
                  <SidebarMenuButton
                    tooltip={item.title}
                    className={cn(
                      "hover:bg-secondary/50 text-foreground! shrink-0 cursor-pointer",
                      isActive && "text-secondary!",
                    )}
                  >
                    {item.icon && (
                      <Icon src={item.icon} className="size-[15px] shrink-0" />
                    )}
                    <span className="font-roboto text-[11px] font-normal tracking-[0.33px]">
                      {item.title}
                    </span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
            </NavLink>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
