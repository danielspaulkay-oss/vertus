"use client";

import { RefreshCw, Download, Plus } from "lucide-react";
import DataTableSearch from "./DataTableSearch";

type DataTableToolbarProps = {
  title?: string;
  total?: number;
  searchValue?: string;
  onSearch?: (value: string) => void;
  onRefresh?: () => void;
  onExport?: () => void;
  onAdd?: () => void;
  addLabel?: string;
};

export default function DataTableToolbar({
  title = "Records",
  total = 0,
  searchValue = "",
  onSearch,
  onRefresh,
  onExport,
  onAdd,
  addLabel = "Add New",
}: DataTableToolbarProps) {
  const handleSearchChange = (value: string) => {
    if (onSearch) {
      onSearch(value);
    }
  };

  return (
    <div className="flex flex-col gap-4 rounded-t-3xl border-b border-slate-200 bg-white p-6 lg:flex-row lg:items-center lg:justify-between">

      {/* Left Side */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          {title}
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          {total} record{total === 1 ? "" : "s"}
        </p>
      </div>

      {/* Right Side */}
      <div className="flex flex-wrap items-center gap-3">

        <DataTableSearch
          value={searchValue}
          onChange={handleSearchChange}
        />

        <button
          type="button"
          onClick={onRefresh}
          className="rounded-xl border border-slate-300 p-2 transition hover:bg-slate-100"
        >
          <RefreshCw size={20} />
        </button>

        <button
          type="button"
          onClick={onExport}
          className="rounded-xl border border-slate-300 p-2 transition hover:bg-slate-100"
        >
          <Download size={20} />
        </button>

        <button
          type="button"
          onClick={onAdd}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2 font-medium text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          {addLabel}
        </button>

      </div>

    </div>
  );
}