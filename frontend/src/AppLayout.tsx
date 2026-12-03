import { Outlet } from "react-router";

export function AppLayout() {
  return (
    <main className="flex-1">
      <Outlet />
    </main>
  );
}
