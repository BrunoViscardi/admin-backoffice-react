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

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 px-80">
        <CardUsers />
        <div className="flex h-full flex-col gap-4">
          <CardOrders />
          <CardCommissions />
        </div>
      </div>
    </div>
  );
}
