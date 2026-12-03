import { createColumnHelper } from "@tanstack/react-table";
import { type Order } from "@/types/order";

import { type DataTableFeatures } from "@/pages/Users/table/data-table-features";

import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import OrdersActionsCell from "../components/OrdersActionsCell";
import { Badge } from "@/components/ui/badge";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, Order>();

export const columns = columnHelper.columns([
  columnHelper.accessor("id", {
    header: "ID",
    minSize: 60,
  }),
  columnHelper.accessor("status", {
    header: "Status",
    maxSize: 90,
    filterFn: "equals",
    cell: ({ row }) => {
      const status = row.getValue("status");

      return status === "active" ? (
        <Badge variant="outline">active</Badge>
      ) : (
        <Badge variant="secondary">inactive</Badge>
      );
    },
  }),
  columnHelper.accessor("total", {
    header: "Valor Total",
    minSize: 140,
  }),
  columnHelper.accessor("date", {
    header: "Data",
    minSize: 140,
  }),
  columnHelper.display({
    id: "actions",
    maxSize: 40,
    cell: ({ row }) => <OrdersActionsCell order={row.original} />,
  }),
]);
