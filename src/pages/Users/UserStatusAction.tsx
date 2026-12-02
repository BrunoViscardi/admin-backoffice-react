import { useData } from "@/hooks/useData";
import type { User } from "@/types/user";

export default function UserStatusAction({ user }: { user: User }) {
  const { editUser } = useData();

  function toggleStatus() {
    const newStatus = user.status === "active" ? "inactive" : "active";

    editUser(user.id, "status", newStatus);
  }

  return (
    <div onClick={toggleStatus}>
      {user.status === "active" ? "Desativar usuário" : "Ativar usuário"}
    </div>
  );
}
