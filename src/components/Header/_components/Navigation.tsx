import { Button } from "@/components/ui/button";
import { Link, NavLink } from "react-router";

export default function Navigation() {
  return (
    <ul className="flex items-center gap-8">
      {menuItems.map((item) => (
        <li key={item.link}>
          <NavLink to={item.link} className="text-base font-normal">
            {item.name}
          </NavLink>
        </li>
      ))}
      <Link to="/login">
        <Button className="cursor-pointer text-sm font-normal">
          Get Started
        </Button>
      </Link>
    </ul>
  );
}

const menuItems = [
  { name: "Features", link: "/#features" },
  { name: "Pricing", link: "/#pricing" },
  { name: "Contact", link: "/#contact" },
  { name: "FAQ", link: "/#faq" },
];
