import { columns } from "./table/columns";
import { DataTable } from "./table/data-table";
import { useData } from "@/hooks/useData";

export default function UsersList() {
  const { users, loading, error } = useData();

  if (loading) return <p>Carregando usuários...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight pt-8">
        Usuários Cadastrados
      </h1>
      <h2 className="text-lg text-muted-foreground">
        Lista de usuários cadastrados no sistema.
      </h2>
      <DataTable columns={columns} data={users} />
    </div>
  );
}
