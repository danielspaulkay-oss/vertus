import { Inbox } from "lucide-react";

type EmptyStateProps = {
  title?: string;
  description?: string;
};

export default function EmptyState({
  title = "No data available",
  description = "There is nothing to display yet.",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white py-20 text-center">
      <Inbox className="mb-4 h-14 w-14 text-slate-400" />

      <h3 className="text-xl font-semibold text-slate-700">
        {title}
      </h3>

      <p className="mt-2 max-w-md text-slate-500">
        {description}
      </p>
    </div>
  );
}