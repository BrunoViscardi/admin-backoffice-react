import { createColumnHelper } from "@tanstack/react-table";
import { type Order } from "@/types/order";

import { type DataTableFeatures } from "@/components/shared/table/DataTableFeatures";

import {
  ArrowUpDown,
  CircleCheckBig,
  CircleX,
  Clock,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import OrdersActionsCell from "../components/OrdersActionsCell";
import { Badge } from "@/components/ui/badge";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

// Use `accessor` for data columns and `display` for columns without one.
type OrderTableRow = Order & {
  clientName: string;
  sellerName: string;
};

const columnHelper = createColumnHelper<DataTableFeatures, OrderTableRow>();

export const columns = columnHelper.columns([
  columnHelper.accessor("id", {
    header: "ID",
    minSize: 60,
    size: 60,
  }),
  columnHelper.accessor("clientName", {
    header: "Cliente",
    minSize: 400,
  }),
  columnHelper.accessor("status", {
    header: "Status",
    minSize: 90,
    filterFn: "equals",
    cell: ({ row }) => {
      const status = row.getValue("status");

      switch (status) {
        case "completed":
          return (
            <Badge variant="secondary">
              {" "}
              <CircleCheckBig /> Completed
            </Badge>
          );

        case "processing":
          return (
            <Badge variant="secondary">
              {" "}
              <RefreshCw /> Processing
            </Badge>
          );

        case "pending":
          return (
            <Badge variant="secondary">
              {" "}
              <Clock /> Pending
            </Badge>
          );

        case "cancelled":
          return (
            <Badge variant="secondary">
              {" "}
              <CircleX /> Cancelled
            </Badge>
          );

        default:
          return <Badge variant="secondary">Unknown</Badge>;
      }
    },
  }),
  columnHelper.accessor("total", {
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Valor Total
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    minSize: 100,
    cell: ({ row }) => {
      const total = parseFloat(row.getValue("total"));
      const formatted = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(total);

      return <div className="text-left font-medium">{formatted}</div>;
    },
  }),
  columnHelper.accessor("date", {
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Data
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    minSize: 140,
    cell: ({ row }) => {
      const formattedDate = new Intl.DateTimeFormat("pt-BR").format(
        new Date(row.original.date),
      );

      return <div className="text-left font-medium">{formattedDate}</div>;
    },
  }),
  columnHelper.display({
    id: "actions",
    size: 40,
    cell: ({ row }) => <OrdersActionsCell order={row.original} />,
  }),
]);
