import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./Sidebar";
import { Outlet } from "react-router-dom";
import Header from "./Header";

export default function Layout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="min-w-0 flex-1">
        <Header />
        <div className="mx-auto w-full max-w-7xl px-4">
          <Outlet />
        </div>
      </main>
    </SidebarProvider>
  );
}
