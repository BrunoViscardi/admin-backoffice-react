import { columns } from "./table/ComissionsColumns";
//import { DataTable } from "./table/commissions-data-table";
import { useData } from "@/hooks/useData";

export default function CommissionsList() {
  const { commissions, orders, users, loading, error } = useData();

  if (loading) return <p>Carregando comissões...</p>;
  if (error) return <p>{error}</p>;

  const ordersById = new Map(orders.map((order) => [order.id, order] as const));
  const sellersById = new Map(users.map(({ id, name }) => [id, name] as const));
  const commissionsWithNames = commissions.map((commission) => {
    const sellerId = ordersById.get(commission.orderId)?.sellerId ?? null;

    return {
      ...commission,
      orderId: commission.orderId,
      sellerId,
      sellerName:
        sellerId === null
          ? "Não encontrado"
          : (sellersById.get(sellerId) ?? "Não encontrado"),
    };
  });

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight pt-8">Comissões</h1>
      <h2 className="text-lg text-muted-foreground">
        Lista de comissões dos vendedores.
      </h2>
      {/* <DataTable columns={columns} data={commissionsWithNames} /> */}
    </div>
  );
}
