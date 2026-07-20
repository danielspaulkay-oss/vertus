type CompetitionStatCardProps = {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  color?: string;
};

export default function CompetitionStatCard({
  title,
  value,
  subtitle,
  icon,
  color = "bg-blue-600",
}: CompetitionStatCardProps) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 p-6">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h2 className="text-4xl font-bold mt-3 text-slate-800">
            {value}
          </h2>

          {subtitle && (
            <p className="text-sm text-slate-500 mt-2">
              {subtitle}
            </p>
          )}

        </div>

        <div
          className={`w-16 h-16 rounded-2xl ${color} flex items-center justify-center text-white`}
        >
          {icon}
        </div>

      </div>

    </div>
  );
}