export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <div className="mt-[7px] flex flex-col gap-1.5 px-5 lg:flex-row">
        {children}
      </div>
    </section>
  );
}
