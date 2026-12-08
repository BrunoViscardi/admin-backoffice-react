import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { ArrowUpRightIcon } from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useData } from "@/hooks/useData";

export default function CardOrders() {
  const navigate = useNavigate();
  const { orders } = useData();
  const completedOrders = orders
    ? orders.filter((order) => order.status === "completed")
    : [];
  const completedOrdersCount = completedOrders.length;
  const totalCompletedOrders = completedOrders.reduce(
    (total, order) => total + order.total,
    0,
  );
  const formattedTotalCompletedOrders = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(totalCompletedOrders);

  return (
    <Card>
      <CardHeader>
        <CardDescription> Total de </CardDescription>
        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          {formattedTotalCompletedOrders}
        </CardTitle>
      </CardHeader>
      <CardContent>em {completedOrdersCount} pedidos completados</CardContent>
      <CardFooter>
        <Button onClick={() => navigate("/orders")}>
          Ver todos os pedidos <ArrowUpRightIcon data-icon="inline-end" />
        </Button>
      </CardFooter>
    </Card>
  );
}
