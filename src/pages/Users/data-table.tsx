"use client";
import * as React from "react";

import {
  useTable,
  type ColumnDef,
  type RowData,
  type SortingState,
  type ColumnFiltersState,
} from "@tanstack/react-table";

import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { features, type DataTableFeatures } from "./data-table-features";
import { DataTablePagination } from "./DataTablePagination";
import { Input } from "@/components/ui/input";

interface DataTableProps<TData extends RowData> {
  columns: ColumnDef<DataTableFeatures, TData>[];
  data: TData[];
}

export function DataTable<TData extends RowData>({
  columns,
  data,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const table = useTable({
    features,
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    state: {
      sorting,
      columnFilters,
    },
  });

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center">
      <div className="flex w-full flex-row justify-between items-center py-4">
        <Input
          placeholder="Nome do usuário..."
          value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("name")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />

        <div className="flex flex-row gap-4">
          <div className="flex items-center">
            <NativeSelect
              className="w-36"
              onChange={(event) =>
                table.getColumn("status")?.setFilterValue(event.target.value)
              }
            >
              <NativeSelectOption value="">Status</NativeSelectOption>
              <NativeSelectOption value="active">Ativo</NativeSelectOption>
              <NativeSelectOption value="inactive">Inativo</NativeSelectOption>
            </NativeSelect>
          </div>
          <div className="flex items-center">
            <NativeSelect
              className="w-36"
              onChange={(event) =>
                table.getColumn("role")?.setFilterValue(event.target.value)
              }
            >
              <NativeSelectOption value="">Tipo</NativeSelectOption>
              <NativeSelectOption value="admin">
                Administrador
              </NativeSelectOption>
              <NativeSelectOption value="user">Usuário</NativeSelectOption>
              <NativeSelectOption value="seller">Vendedor</NativeSelectOption>
            </NativeSelect>
          </div>
        </div>
      </div>
      <div className="overflow-hidden rounded-md border">
        <Table
          style={{
            width: "100%",
            minWidth: table.getTotalSize(),
            tableLayout: "fixed",
          }}
        >
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead
                      key={header.id}
                      style={{ width: header.getSize() }}
                    >
                      {header.isPlaceholder ? null : (
                        <table.FlexRender header={header} />
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      style={{ width: cell.column.getSize() }}
                    >
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  Sem resultados.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="mt-2">
        <DataTablePagination table={table} />
      </div>
    </div>
  );
}
