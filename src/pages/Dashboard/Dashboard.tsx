import { Stone } from "lucide-react";
import CardCommissions from "./components/CardCommissions";
import CardOrders from "./components/CardOrders";
import CardUsers from "./components/CardUsers";

export default function Dashboard() {
  return (
    <div>
      <header className="flex flex-col items-center justify-center gap-2 px-6 pt-16 pb-8 ">
        <div className="flex items-center justify-center gap-2">
          <Stone className="size-[50px]" />
          <span className="font-bold text-[30px]">Backoffice</span>
        </div>

        <span className=" text-center text-[18px] max-w-2xl text-muted-foreground">
          Acompanhe usuários, pedidos e comissões em um só lugar. Monitore
          indicadores e gerencie as principais operações de forma simples e
          eficiente.
        </span>
      </header>

      <div className="mx-auto grid w-full max-w-[688px] grid-cols-1 justify-items-center gap-4 px-4 lg:grid-cols-2">
        <CardUsers />
        <div className="flex h-full w-full max-w-[320px] flex-col gap-4">
          <CardOrders />
          <CardCommissions />
        </div>
      </div>
    </div>
  );
}
