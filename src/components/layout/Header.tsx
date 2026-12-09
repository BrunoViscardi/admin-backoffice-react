import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function Header() {
  return (
    <div className="flex items-center justify-between p-4">
      <SidebarTrigger />
      <ThemeToggle />
    </div>
  );
}
