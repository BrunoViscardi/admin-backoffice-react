import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { Home, BookUser, Package, HandCoins, Stone } from "lucide-react";

const menu_items = [
  { title: "Dashboard", icon: <Home />, path: "/" },
  { title: "Usuários", icon: <BookUser />, path: "/users" },
  { title: "Pedidos", icon: <Package />, path: "/orders" },
  { title: "Comissões", icon: <HandCoins />, path: "/commissions" },
];

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader
        render={<a href="/" />}
        className="p-4 flex-row items-center gap-2 bg-sidebar-accent text-sidebar-accent-foreground"
      >
        <Stone />
        <span className="font-bold">Backoffice</span>
      </SidebarHeader>
      <SidebarMenu className="p-4">
        {menu_items.map((item) => (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton render={<a href={item.path} />}>
              <span>{item.icon}</span>
              <span>{item.title}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </Sidebar>
  );
}
