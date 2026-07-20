import Link from "next/link";
import {
  Plus,
  Search,
  Trophy,
  CalendarDays,
  MapPin,
  Users,
  ArrowRight,
} from "lucide-react";

const competitions = [
  {
    id: 1,
    name: "SA Schools Hockey U18 IPT",
    status: "LIVE",
    venue: "Hilton College",
    dates: "3 Jul - 8 Jul 2026",
    teams: 16,
  },
  {
    id: 2,
    name: "Limpopo Schools League",
    status: "UPCOMING",
    venue: "Polokwane",
    dates: "15 Aug - 30 Sept 2026",
    teams: 22,
  },
  {
    id: 3,
    name: "Makhado Lions Festival",
    status: "PLANNING",
    venue: "Louis Trichardt",
    dates: "12 Sept 2026",
    teams: 8,
  },
];

export default function CompetitionsPage() {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold text-slate-800">
            Competitions
          </h1>

          <p className="text-slate-500 mt-2">
            Create and manage sports competitions.
          </p>

        </div>

        <Link
          href="/competitions/new"
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 transition"
        >
          <Plus size={20} />
          New Competition
        </Link>

      </div>

      {/* Search */}

      <div className="relative max-w-md">

        <Search
          className="absolute left-4 top-3.5 text-slate-400"
          size={18}
        />

        <input
          placeholder="Search competitions..."
          className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>

      {/* Competition Cards */}

      <div className="grid gap-6">

        {competitions.map((competition) => (

          <div
            key={competition.id}
            className="rounded-3xl bg-white border border-slate-200 shadow-lg hover:shadow-xl transition"
          >

            <div className="p-8">

              <div className="flex justify-between items-start">

                <div>

                  <div className="flex items-center gap-3">

                    <Trophy className="text-blue-600" size={28} />

                    <h2 className="text-2xl font-bold">
                      {competition.name}
                    </h2>

                  </div>

                  <div className="mt-6 flex flex-wrap gap-6 text-slate-600">

                    <div className="flex items-center gap-2">

                      <MapPin size={18} />

                      {competition.venue}

                    </div>

                    <div className="flex items-center gap-2">

                      <CalendarDays size={18} />

                      {competition.dates}

                    </div>

                    <div className="flex items-center gap-2">

                      <Users size={18} />

                      {competition.teams} Teams

                    </div>

                  </div>

                </div>

                <span
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    competition.status === "LIVE"
                      ? "bg-green-100 text-green-700"
                      : competition.status === "UPCOMING"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {competition.status}
                </span>

              </div>

              <div className="mt-8 flex justify-end">

                <Link
                  href={`/competitions/${competition.id}`}
                  className="flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-800 transition"
                >
                  Open Competition
                  <ArrowRight size={18} />
                </Link>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}