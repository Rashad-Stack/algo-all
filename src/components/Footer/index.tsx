import Product from "./_components/Product";
import Socials from "./_components/Socials";

export default function Footer() {
  return (
    <footer className="bg-footer text-footer-foreground pt-12.5">
      <div className="container mx-auto grid gap-8 max-2xl:px-4">
        <Socials />
        <Product />
      </div>
    </footer>
  );
}
