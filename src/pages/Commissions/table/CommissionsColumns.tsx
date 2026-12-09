import { createColumnHelper } from "@tanstack/react-table";
import { type Commission } from "@/types/commission";

import { type DataTableFeatures } from "@/components/shared/table/DataTableFeatures";
import OrderDetails from "@/pages/Orders/components/OrderDetails";
import { useState } from "react";

import {
  ArrowUpDown,
  ArrowUpRightIcon,
  CircleCheckBig,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { useData } from "@/hooks/useData";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

// Use `accessor` for data columns and `display` for columns without one.
type CommissionTableRow = Commission & {
  orderId: number;
  sellerId: number | null;
  sellerName: string;
};

const columnHelper = createColumnHelper<
  DataTableFeatures,
  CommissionTableRow
>();

export const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    minSize: 40,
    size: 40,
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  }),
  columnHelper.accessor("id", {
    header: "ID",
    minSize: 40,
    size: 40,
  }),
  columnHelper.accessor("sellerName", {
    minSize: 400,
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Vendedor
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
  }),
  columnHelper.accessor("orderId", {
    header: "ID do Pedido",
    minSize: 60,
    cell: ({ row }) => {
      const [detailsOpen, setDetailsOpen] = useState(false);
      const orderId = row.getValue<number>("orderId");
      const { orders } = useData();
      const order = orders.find((item) => item.id === orderId);

      return (
        <>
          <HoverCard>
            <HoverCardTrigger
              delay={10}
              closeDelay={100}
              render={
                <Button variant="link" className="h-5 px-0">
                  {orderId}
                </Button>
              }
            />
            <HoverCardContent side="bottom" align="start" className="w-full">
              <Button variant="link" onClick={() => setDetailsOpen(true)}>
                Ver pedido {orderId} <ArrowUpRightIcon data-icon="inline-end" />
              </Button>
            </HoverCardContent>
          </HoverCard>

          {order && (
            <OrderDetails
              order={order}
              open={detailsOpen}
              onOpenChange={setDetailsOpen}
            />
          )}
        </>
      );
    },
  }),
  columnHelper.accessor("amount", {
    header: "Valor",
    minSize: 100,
    cell: ({ row }) => {
      const total = parseFloat(row.getValue("amount"));
      const formatted = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(total);

      return <div className="text-left font-medium">{formatted}</div>;
    },
  }),
  columnHelper.accessor("status", {
    header: "Status",
    minSize: 90,
    filterFn: "equals",
    cell: ({ row }) => {
      const status = row.getValue("status");

      switch (status) {
        case "paid":
          return (
            <Badge variant="secondary">
              {" "}
              <CircleCheckBig /> Paid
            </Badge>
          );

        case "pending":
          return (
            <Badge variant="secondary">
              {" "}
              <Clock /> Pending
            </Badge>
          );

        default:
          return <Badge variant="secondary">Unknown</Badge>;
      }
    },
  }),
]);
