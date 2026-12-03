import { useState } from "react";
import { ArrowUpRightIcon, MoreHorizontal } from "lucide-react";
import type { Order } from "@/types/order";
import { Button } from "@/components/ui/button";
import OrderDetails from "./OrderDetails";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function OrdersActionsCell({ order }: { order: Order }) {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="ghost" className="h-4 w-8 p-0" />}
        >
          <span className="sr-only">Abrir menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end">
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setDetailsOpen(true)}>
            Ver detalhes <ArrowUpRightIcon data-icon="inline-end" />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <OrderDetails
        order={order}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />
    </>
  );
}
