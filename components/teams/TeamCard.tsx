import Link from "next/link";
import { Users, ChevronRight } from "lucide-react";

type TeamCardProps = {
  id: string;
  name: string;
  school?: string;
  province?: string;
  players: number;
  coaches: number;
  logo?: string;
};

export default function TeamCard({
  id,
  name,
  school,
  province,
  players,
  coaches,
}: TeamCardProps) {
  return (
    <Link
      href={`/teams/${id}`}
      className="group block bg-white rounded-3xl border border-slate-200 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
    >
      {/* Header */}

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">

        <div className="flex justify-between items-center">

          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-3xl">
            🏑
          </div>

          <ChevronRight
            size={24}
            className="group-hover:translate-x-2 transition-transform"
          />

        </div>

        <h2 className="mt-6 text-2xl font-bold">
          {name}
        </h2>

        {school && (
          <p className="text-blue-100 mt-1">
            {school}
          </p>
        )}

        {province && (
          <p className="text-blue-200 text-sm mt-1">
            {province}
          </p>
        )}

      </div>

      {/* Body */}

      <div className="p-6">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-slate-500 text-sm">
              Players
            </p>

            <h3 className="text-3xl font-bold text-slate-800">
              {players}
            </h3>

          </div>

          <div>

            <p className="text-slate-500 text-sm">
              Coaches
            </p>

            <h3 className="text-3xl font-bold text-slate-800">
              {coaches}
            </h3>

          </div>

        </div>

        <div className="mt-6 flex items-center gap-2 text-blue-600 font-semibold">

          <Users size={18} />

          View Team

        </div>

      </div>

    </Link>
  );
}