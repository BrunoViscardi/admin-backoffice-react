import { useData } from "@/hooks/useData";
import type { User } from "@/types/user";
import { Switch } from "@/components/ui/switch";

export default function UserStatusAction({ user }: { user: User }) {
  const { editUser } = useData();

  function toggleStatus() {
    const newStatus = user.status === "active" ? "inactive" : "active";

    editUser(user.id, "status", newStatus);
  }

  return (
    <div className="flex items-center gap-2">
      <Switch
        id="status"
        checked={user.status === "active"}
        onCheckedChange={toggleStatus}
      />
      <span className="text-sm text-muted-foreground">
        {user.status === "active" ? "Ativo" : "Inativo"}
      </span>
    </div>
  );
}
