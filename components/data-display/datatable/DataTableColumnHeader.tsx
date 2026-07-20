"use client";

import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";

type SortDirection = "asc" | "desc" | null;

type DataTableColumnHeaderProps = {
  title: string;
  sortable?: boolean;
  direction: SortDirection;
  onSort?: () => void;
};

export default function DataTableColumnHeader({
  title,
  sortable = false,
  direction,
  onSort,
}: DataTableColumnHeaderProps) {
  if (!sortable) {
    return (
      <span className="font-semibold text-slate-700">
        {title}
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={onSort}
      className="flex items-center gap-2 font-semibold text-slate-700 transition hover:text-blue-600"
    >
      <span>{title}</span>

      {direction === null && <ArrowUpDown size={16} />}

      {direction === "asc" && <ArrowUp size={16} />}

      {direction === "desc" && <ArrowDown size={16} />}
    </button>
  );
}