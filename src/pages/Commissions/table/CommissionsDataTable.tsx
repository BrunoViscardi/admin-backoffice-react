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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  features,
  type DataTableFeatures,
} from "@/components/shared/table/DataTableFeatures";
import { DataTablePagination } from "@/components/shared/table/DataTablePagination";
import { CircleCheckBig, Clock } from "lucide-react";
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
  const [rowSelection, setRowSelection] = React.useState({});
  const table = useTable({
    features,
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      rowSelection,
    },
  });
  const selectedCommissionTotal = table
    .getSelectedRowModel()
    .rows.reduce((total, row) => total + Number(row.getValue("amount")), 0);
  const formattedSelectedCommissionTotal = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(selectedCommissionTotal);

  return (
    <div className="w-full flex flex-col items-center py-4 ">
      <div
        className="flex w-full flex-row items-center py-4"
        style={{ width: table.getTotalSize() }}
      >
        <div className="flex w-full items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <Input
              placeholder="Nome do vendedor..."
              value={
                (table.getColumn("sellerName")?.getFilterValue() as string) ??
                ""
              }
              onChange={(event) =>
                table
                  .getColumn("sellerName")
                  ?.setFilterValue(event.target.value)
              }
              className="max-w-sm w-80"
            />
            <div className="whitespace-nowrap text-sm font-medium">
              Total selecionado: {formattedSelectedCommissionTotal}
            </div>
          </div>
          <Select
            value={
              (table.getColumn("status")?.getFilterValue() as string) || null
            }
            onValueChange={(value) =>
              table
                .getColumn("status")
                ?.setFilterValue(value === "all" ? "" : (value ?? ""))
            }
          >
            <SelectTrigger className="w-36">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent side="bottom" alignItemWithTrigger={false}>
              <SelectGroup>
                <SelectLabel>Filtrar por Status</SelectLabel>
                <SelectItem value="all"> Todos</SelectItem>
                <SelectItem value="paid">
                  {" "}
                  <CircleCheckBig /> Paid
                </SelectItem>
                <SelectItem value="pending">
                  {" "}
                  <Clock /> Pending
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div
        className="overflow-hidden rounded-md border"
        style={{ width: table.getTotalSize() }}
      >
        <Table
          style={{
            width: table.getTotalSize(),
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
