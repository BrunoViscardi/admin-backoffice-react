"use Users";

import { createColumnHelper } from "@tanstack/react-table";
import { type User } from "@/types/user";

import { type DataTableFeatures } from "./data-table-features";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, User>();

export const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: "Nome",
  }),
  columnHelper.accessor("email", {
    header: "Email",
  }),
  columnHelper.accessor("role", {
    header: "Tipo",
  }),
  columnHelper.accessor("country", {
    header: "País",
  }),
  columnHelper.accessor("status", {
    header: "Status",
  }),
]);
