import { columns } from "./columns";
import { DataTable } from "./data-table";
import { useData } from "@/hooks/useData";

export default function UsersList() {
  const { users, loading, error } = useData();

  if (loading) return <p>Carregando usuários...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={users} />
    </div>
  );
}
