import BottomBar from "./_components/BottomBar";
import Company from "./_components/Company";
import Product from "./_components/Product";
import Socials from "./_components/Socials";

export default function Footer() {
  return (
    <footer className="bg-footer text-footer-foreground py-12.5">
      <div className="container mx-auto grid gap-8 max-2xl:px-4">
        <Socials />
        <Product />
        <Company />

        <span className="block border-b border-[#374151]" />
        <BottomBar />
      </div>
    </footer>
  );
}
