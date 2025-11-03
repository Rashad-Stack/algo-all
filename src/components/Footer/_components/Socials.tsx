import Icon from "@/components/Icon";
import Logo from "@/components/Logo";

export default function Socials() {
  return (
    <div>
      <Logo />
      <p className="mt-[11px] text-sm">
        Empowering traders worldwide with cutting-edge algorithmic trading
        technology and comprehensive market analysis tools.
      </p>

      <ul className="mt-5 flex items-center">
        {socialMedia.map((item) => (
          <li key={item.name} className="mr-6 last:mr-0">
            <a href={item.href} target="_blank" rel="noopener noreferrer">
              <Icon src={item.icon} className="size-5" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

const socialMedia = [
  {
    name: "facebook",
    href: "https://facebook.com",
    icon: "/icons/facebook.svg",
  },
  {
    name: "twitter",
    href: "https://twitter.com",
    icon: "/icons/twitter.svg",
  },
  {
    name: "linkedin",
    href: "https://linkedin.com",
    icon: "/icons/linkedin.svg",
  },
  {
    name: "github",
    href: "https://github.com",
    icon: "/icons/github.svg",
  },
  {
    name: "main",
    href: "mailto:info@algoall.com",
    icon: "/icons/email.svg",
  },
];
