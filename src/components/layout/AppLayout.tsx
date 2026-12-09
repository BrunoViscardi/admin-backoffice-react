import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./Sidebar";
import { Outlet } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

export default function Layout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="min-w-0 flex-1">
        <div className="flex items-center justify-between p-4">
          <SidebarTrigger />
          <ThemeToggle />
        </div>
        <div className="mx-auto w-full max-w-7xl px-4">
          <Outlet />
        </div>
      </main>
    </SidebarProvider>
  );
}
