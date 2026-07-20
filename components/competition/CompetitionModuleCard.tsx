import Link from "next/link";
import { ArrowRight } from "lucide-react";

type CompetitionModuleCardProps = {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  color?: string;
  count?: string | number;
};

export default function CompetitionModuleCard({
  title,
  description,
  href,
  icon,
  color = "bg-blue-600",
  count,
}: CompetitionModuleCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-3xl border border-slate-200 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
    >
      <div className="flex items-start justify-between">

        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl ${color} text-white transition-transform duration-300 group-hover:scale-110`}
        >
          {icon}
        </div>

        {count !== undefined && (
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
            {count}
          </span>
        )}
      </div>

      <h2 className="mt-6 text-2xl font-bold text-slate-800">
        {title}
      </h2>

      <p className="mt-3 leading-7 text-slate-500">
        {description}
      </p>

      <div className="mt-8 flex items-center justify-between">

        <span className="font-semibold text-blue-600">
          Open Module
        </span>

        <ArrowRight
          size={22}
          className="transition-transform duration-300 group-hover:translate-x-2"
        />

      </div>

    </Link>
  );
}