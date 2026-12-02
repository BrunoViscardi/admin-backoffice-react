"use Users";

import { createColumnHelper } from "@tanstack/react-table";
import { type User } from "@/types/user";

import { type DataTableFeatures } from "./data-table-features";

import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

import UserStatusAction from "./UserStatusAction";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, User>();

export const columns = columnHelper.columns([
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
  }),
  columnHelper.display({
    id: "actions",
    maxSize: 40,
    cell: ({ row }) => {
      const user = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" className="h-4 w-8 p-0" />}
          >
            <span className="sr-only">Abrir menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Editar</DropdownMenuLabel>

              <DropdownMenuItem>
                <UserStatusAction user={user} />
              </DropdownMenuItem>

              <DropdownMenuSeparator />
              <DropdownMenuItem>Ver detalhes</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  }),
]);
