"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";

import DataTableToolbar from "./DataTableToolbar";
import DataTablePagination from "./DataTablePagination";
import DataTableColumnHeader from "./DataTableColumnHeader";
import { DataTableProps } from "./types";

type SortDirection = "asc" | "desc";

export default function DataTable<
  T extends Record<string, any> & { id?: string | number }
>({
  title = "Records",
  columns,
  data,
  searchable = true,
  pagination = true,
  pageSize: defaultPageSize = 10,
  emptyMessage = "No records found.",
  className,
}: DataTableProps<T>) {
  const [search, setSearch] = useState("");

  const [sortColumn, setSortColumn] = useState<string | null>(null);

  const [sortDirection, setSortDirection] =
    useState<SortDirection>("asc");

  const [page, setPage] = useState(1);

  const [pageSize, setPageSize] =
    useState(defaultPageSize);

  //----------------------------------------------------
  // SEARCH
  //----------------------------------------------------

  const filteredData = useMemo(() => {
    if (!search) return data;

    return data.filter((row) =>
      columns.some((column) => {
        if (column.searchable === false) return false;

        const value = row[column.key];

        return String(value ?? "")
          .toLowerCase()
          .includes(search.toLowerCase());
      })
    );
  }, [search, data, columns]);

  //----------------------------------------------------
  // SORT
  //----------------------------------------------------

  const sortedData = useMemo(() => {
    if (!sortColumn) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aValue = a[sortColumn];
      const bValue = b[sortColumn];

      if (aValue == null) return 1;
      if (bValue == null) return -1;

      if (aValue < bValue)
        return sortDirection === "asc" ? -1 : 1;

      if (aValue > bValue)
        return sortDirection === "asc" ? 1 : -1;

      return 0;
    });
  }, [filteredData, sortColumn, sortDirection]);

  //----------------------------------------------------
  // PAGINATION
  //----------------------------------------------------

  const totalPages = Math.max(
    1,
    Math.ceil(sortedData.length / pageSize)
  );

  const pagedData = useMemo(() => {
    const start = (page - 1) * pageSize;

    return sortedData.slice(start, start + pageSize);
  }, [sortedData, page, pageSize]);

  //----------------------------------------------------
  // SORT CLICK
  //----------------------------------------------------

  function handleSort(column: string) {
    if (sortColumn !== column) {
      setSortColumn(column);
      setSortDirection("asc");
      return;
    }

    setSortDirection((previous) =>
      previous === "asc" ? "desc" : "asc"
    );
  }

  return (
    <div
      className={clsx(
        "overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg",
        className
      )}
    >
      {searchable && (
        <DataTableToolbar
          title={title}
          total={sortedData.length}
          searchValue={search}
          onSearch={setSearch}
        />
      )}

      <div className="overflow-x-auto">

        <table className="min-w-full">

          <thead className="sticky top-0 bg-slate-100">

            <tr>

              {columns.map((column) => (

                <th
                  key={String(column.key)}
                  className="px-6 py-4 text-left text-sm font-semibold"
                >
                  <DataTableColumnHeader
                    title={column.header}
                    sortable={column.sortable}
                    direction={
                      sortColumn === column.key
                        ? sortDirection
                        : null
                    }
                    onSort={() =>
                      column.sortable &&
                      handleSort(String(column.key))
                    }
                  />
                </th>

              ))}

            </tr>

          </thead>

          <tbody>

            {pagedData.length === 0 ? (

              <tr>

                <td
                  colSpan={columns.length}
                  className="py-20 text-center text-slate-500"
                >
                  {emptyMessage}
                </td>

              </tr>

            ) : (

              pagedData.map((row, index) => (

                <tr
                  key={row.id ?? index}
                  className="border-t hover:bg-slate-50 transition"
                >

                  {columns.map((column) => (

                    <td
                      key={String(column.key)}
                      className="px-6 py-5"
                    >
                      {column.render
                        ? column.render(row)
                        : String(
                            row[column.key] ?? ""
                          )}
                    </td>

                  ))}

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      {pagination && (
        <DataTablePagination
          page={page}
          totalPages={totalPages}
          pageSize={pageSize}
          totalRows={sortedData.length}
          onPrevious={() =>
            setPage((p) => Math.max(1, p - 1))
          }
          onNext={() =>
            setPage((p) =>
              Math.min(totalPages, p + 1)
            )
          }
          onFirst={() => setPage(1)}
          onLast={() => setPage(totalPages)}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setPage(1);
          }}
        />
      )}

    </div>
  );
}