import { ReactNode } from "react";

export type DataTableColumn<T> = {
  key: keyof T | string;

  header: string;

  align?: "left" | "center" | "right";

  width?: number | string;

  render?: (row: T) => ReactNode;

  sortable?: boolean;

  searchable?: boolean;
};

export type DataTableProps<T> = {
  columns: DataTableColumn<T>[];

  data: T[];

  title?: string;

  loading?: boolean;

  selectable?: boolean;

  searchable?: boolean;

  pagination?: boolean;

  pageSize?: number;

  emptyMessage?: string;

  className?: string;
};