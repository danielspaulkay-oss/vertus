"use client";

import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

type Props = {
  page: number;
  totalPages: number;
  pageSize: number;
  totalRows: number;

  onPrevious: () => void;
  onNext: () => void;
  onFirst: () => void;
  onLast: () => void;
  onPageSizeChange: (value: number) => void;
};

export default function DataTablePagination({
  page,
  totalPages,
  pageSize,
  totalRows,
  onPrevious,
  onNext,
  onFirst,
  onLast,
  onPageSizeChange,
}: Props) {
  return (
    <div className="flex flex-col gap-4 border-t border-slate-200 bg-white p-5 lg:flex-row lg:items-center lg:justify-between">

      <div className="text-sm text-slate-500">
        Showing page{" "}
        <span className="font-semibold text-slate-800">
          {page}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-slate-800">
          {totalPages}
        </span>{" "}
        ({totalRows} records)
      </div>

      <div className="flex items-center gap-3">

        <select
          value={pageSize}
          onChange={(e) =>
            onPageSizeChange(Number(e.target.value))
          }
          className="rounded-xl border border-slate-300 px-3 py-2"
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>

        <button
          onClick={onFirst}
          disabled={page === 1}
          className="rounded-xl border p-2 disabled:opacity-40"
        >
          <ChevronsLeft size={18} />
        </button>

        <button
          onClick={onPrevious}
          disabled={page === 1}
          className="rounded-xl border p-2 disabled:opacity-40"
        >
          <ChevronLeft size={18} />
        </button>

        <button
          onClick={onNext}
          disabled={page === totalPages}
          className="rounded-xl border p-2 disabled:opacity-40"
        >
          <ChevronRight size={18} />
        </button>

        <button
          onClick={onLast}
          disabled={page === totalPages}
          className="rounded-xl border p-2 disabled:opacity-40"
        >
          <ChevronsRight size={18} />
        </button>

      </div>

    </div>
  );
}