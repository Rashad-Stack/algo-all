import BottomBar from "./_components/BottomBar";
import Company from "./_components/Company";
import Product from "./_components/Product";
import Socials from "./_components/Socials";

export default function Footer() {
  return (
    <footer className="bg-footer text-footer-foreground py-12.5">
      <div className="container mx-auto space-y-8 max-2xl:px-4">
        <div className="grid gap-8 sm:grid-cols-3">
          <Socials />
          <Product />
          <Company />
        </div>

        <span className="block border-b border-[#374151]" />

        <BottomBar />
      </div>
    </footer>
  );
}
