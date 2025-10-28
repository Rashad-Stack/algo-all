import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link, NavLink } from "react-router";

export default function MobileNavigation() {
  return (
    <Sheet>
      <SheetTrigger className="p-0">
        <Icon src="/icons/menu.svg" />
      </SheetTrigger>
      <SheetContent className="h-full justify-between bg-white p-4 max-sm:w-full">
        <SheetHeader hidden />
        <SheetTitle hidden />
        <SheetDescription hidden />
        <div>
          <Logo />

          <ul className="mt-6 flex flex-col items-center gap-8">
            {menuItems.map((item) => (
              <li key={item.link}>
                <SheetClose asChild>
                  <NavLink to={item.link} className="text-base font-normal">
                    {item.name}
                  </NavLink>
                </SheetClose>
              </li>
            ))}
          </ul>
        </div>

        <SheetClose asChild>
          <Link to="/login">
            <Button className="w-full cursor-pointer text-sm font-normal">
              Get Started
            </Button>
          </Link>
        </SheetClose>
      </SheetContent>
    </Sheet>
  );
}

const menuItems = [
  { name: "Features", link: "/#features" },
  { name: "Pricing", link: "/#pricing" },
  { name: "Contact", link: "/#contact" },
  { name: "FAQ", link: "/faq" },
];
