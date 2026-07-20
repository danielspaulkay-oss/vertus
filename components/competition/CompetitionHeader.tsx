import Link from "next/link";
import { ArrowLeft, Circle } from "lucide-react";

type Props = {
  title: string;
  venue: string;
  dates: string;
  status: "LIVE" | "UPCOMING" | "COMPLETED";
};

export default function CompetitionHeader({
  title,
  venue,
  dates,
  status,
}: Props) {
  return (
    <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">

      <div className="flex items-center justify-between">

        <div>

          <Link
            href="/competitions"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowLeft size={18} />
            Back to Competitions
          </Link>

          <h1 className="text-4xl font-bold text-slate-800">
            {title}
          </h1>

          <p className="mt-2 text-slate-500">
            {venue} • {dates}
          </p>

        </div>

        <div
          className={`flex items-center gap-2 px-5 py-3 rounded-full font-semibold ${
            status === "LIVE"
              ? "bg-green-100 text-green-700"
              : status === "UPCOMING"
              ? "bg-blue-100 text-blue-700"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          <Circle
            size={10}
            fill="currentColor"
          />
          {status}
        </div>

      </div>

    </div>
  );
}