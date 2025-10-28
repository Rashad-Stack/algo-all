import { Outlet } from "react-router";

export default function Auth() {
  return (
    <main className="grid min-h-screen place-content-center bg-[radial-gradient(50%_50%_at_50%_50%,#132951_0%,#021B35_100%)]">
      <Outlet />
    </main>
  );
}
