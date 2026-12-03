import { columns } from "./table/OrdersColumns";
import { DataTable } from "./table/order-data-table";
import { useData } from "@/hooks/useData";

export default function OrdersList() {
  const { orders, loading, error } = useData();

  if (loading) return <p>Carregando pedidos...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight pt-8">Pedidos</h1>
      <h2 className="text-lg text-muted-foreground">
        Lista de pedidos cadastrados no sistema.
      </h2>
      <DataTable columns={columns} data={orders} />
    </div>
  );
}
