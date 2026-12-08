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

export default function CardCommissions() {
  const navigate = useNavigate();
  const { commissions } = useData();
  const paidCommissions = commissions
    ? commissions.filter((commission) => commission.status === "paid")
    : [];
  const paidCommissionsCount = paidCommissions.length;
  const totalPaidCommissions = paidCommissions.reduce(
    (total, commission) => total + commission.amount,
    0,
  );
  const formattedTotalPaidCommissions = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(totalPaidCommissions);
  return (
    <Card className="min-h-0 flex-1">
      <CardHeader>
        <CardDescription> Total de </CardDescription>
        <CardTitle className="text-center text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          {formattedTotalPaidCommissions}
        </CardTitle>
      </CardHeader>
      <CardContent>em {paidCommissionsCount} comissões pagas</CardContent>
      <CardFooter className="mt-auto justify-center">
        <Button onClick={() => navigate("/commissions")}>
          Ver todas as comissões <ArrowUpRightIcon data-icon="inline-end" />
        </Button>
      </CardFooter>
    </Card>
  );
}
