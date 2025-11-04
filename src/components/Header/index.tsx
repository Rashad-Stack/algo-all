import Logo from "@/components/Logo";
import { useMediaQuery } from "@/hooks/use-media-query";
import MobileNavigation from "./_components/MobileNavigation";
import Navigation from "./_components/Navigation";

export default function Header() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  return (
    <header className="sticky top-0 z-50 bg-[#FFFFFF]">
      <nav>
        <div className="container mx-auto max-2xl:px-4">
          <div className="flex items-center justify-between py-4">
            <Logo />
            {isMobile ? <MobileNavigation /> : <Navigation />}
          </div>
        </div>
      </nav>
    </header>
  );
}
