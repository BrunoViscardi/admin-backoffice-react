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
  const totalpaidCommissions = paidCommissions.reduce(
    (total, comission) => total + comission.amount,
    0,
  );
  const formattedTotalpaidCommissions = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(totalpaidCommissions);
  return (
    <Card>
      <CardHeader>
        <CardDescription> Total de </CardDescription>
        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          {formattedTotalpaidCommissions}
        </CardTitle>
      </CardHeader>
      <CardContent>em {paidCommissionsCount} comissões pagas</CardContent>
      <CardFooter>
        <Button onClick={() => navigate("/commissions")}>
          Ver todos as comissões <ArrowUpRightIcon data-icon="inline-end" />
        </Button>
      </CardFooter>
    </Card>
  );
}
