type StatCardProps = {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  color?: string;
};

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  color = "bg-blue-600",
}: StatCardProps) {
  return (
    <div className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">

      <div className="flex items-start justify-between">

        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${color} text-white transition-transform duration-300 group-hover:scale-110`}
        >
          {icon}
        </div>

        <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          KPI
        </span>

      </div>

      <p className="mt-6 text-sm font-medium text-slate-500">
        {title}
      </p>

      <h2 className="mt-2 text-4xl font-bold text-slate-800">
        {value}
      </h2>

      {subtitle && (
        <p className="mt-2 text-sm text-slate-500">
          {subtitle}
        </p>
      )}

    </div>
  );
}