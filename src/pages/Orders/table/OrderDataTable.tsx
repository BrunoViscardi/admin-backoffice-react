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
import { CircleCheckBig, CircleX, Clock, RefreshCw } from "lucide-react";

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
    <div className="w-full flex flex-col items-center py-4 ">
      <div
        className="flex flex-row items-center justify-between py-4"
        style={{ width: table.getTotalSize() }}
      >
        <div className="flex flex-row gap-4">
          <div className="flex items-center">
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
                  <SelectItem value="completed">
                    {" "}
                    <CircleCheckBig /> Completed
                  </SelectItem>
                  <SelectItem value="processing">
                    {" "}
                    <RefreshCw /> Processing
                  </SelectItem>
                  <SelectItem value="pending">
                    {" "}
                    <Clock /> Pending
                  </SelectItem>
                  <SelectItem value="cancelled">
                    {" "}
                    <CircleX /> Cancelled
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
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
