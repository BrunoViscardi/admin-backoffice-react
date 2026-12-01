import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./Sidebar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="min-w-0 flex-1">
        <SidebarTrigger />
        <div className="mx-auto w-full max-w-7xl px-4">
          <Outlet />
        </div>
      </main>
    </SidebarProvider>
  );
}
