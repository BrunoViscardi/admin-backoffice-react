"use Users";

import { createColumnHelper } from "@tanstack/react-table";
import { type User } from "@/types/user";

import { type DataTableFeatures } from "../../../components/shared/table/DataTableFeatures";

import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import UserActionsCell from "../components/UserActionsCell";
import { Badge } from "@/components/ui/badge";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, User>();

export const columns = columnHelper.columns([
  columnHelper.accessor("id", {
    header: "ID",
    minSize: 40,
    size: 40,
  }),
  columnHelper.accessor("name", {
    minSize: 220,
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Nome
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
  }),
  columnHelper.accessor("email", {
    header: "Email",
    minSize: 400,
  }),
  columnHelper.accessor("role", {
    header: "Tipo",
    minSize: 140,
    filterFn: "equals",
  }),
  columnHelper.accessor("country", {
    header: "País",
    minSize: 140,
  }),
  columnHelper.accessor("status", {
    header: "Status",
    maxSize: 90,
    filterFn: "equals",
    cell: ({ row }) => {
      const status = row.getValue("status");

      return status === "active" ? (
        <Badge className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300">
          active
        </Badge>
      ) : (
        <Badge variant="secondary">inactive</Badge>
      );
    },
  }),
  columnHelper.display({
    id: "actions",
    maxSize: 40,
    cell: ({ row }) => <UserActionsCell user={row.original} />,
  }),
]);
