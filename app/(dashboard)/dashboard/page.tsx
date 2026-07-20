import {
  Trophy,
  CalendarDays,
  Users,
  ClipboardCheck,
  ArrowUpRight,
  Clock3,
} from "lucide-react";

const stats = [
  {
    title: "Active Competitions",
    value: "3",
    icon: Trophy,
    color: "from-blue-600 to-blue-500",
  },
  {
    title: "Today's Fixtures",
    value: "18",
    icon: CalendarDays,
    color: "from-emerald-600 to-emerald-500",
  },
  {
    title: "Registered Teams",
    value: "42",
    icon: Users,
    color: "from-amber-500 to-orange-500",
  },
  {
    title: "Officials Available",
    value: "27",
    icon: ClipboardCheck,
    color: "from-purple-600 to-indigo-600",
  },
];

const competitions = [
  {
    name: "SA Schools U18 IPT",
    venue: "Hilton College",
    status: "LIVE",
  },
  {
    name: "Limpopo Schools League",
    venue: "Polokwane",
    status: "Upcoming",
  },
  {
    name: "Makhado Lions Festival",
    venue: "Louis Trichardt",
    status: "Planning",
  },
];

const fixtures = [
  {
    teams: "Hilton College vs Grey College",
    time: "09:00",
  },
  {
    teams: "Paul Roos vs DHS",
    time: "11:00",
  },
  {
    teams: "Garsfontein vs Affies",
    time: "13:00",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-4xl font-bold text-slate-800">
          Good Evening, Paul 👋
        </h1>

        <p className="text-slate-500 mt-2">
          Welcome back to Vertus. Here's what's happening today.
        </p>

      </div>

      {/* Stats */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-3xl bg-white shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition"
            >
              <div className={`h-2 bg-gradient-to-r ${stat.color}`} />

              <div className="p-6">

                <div className="flex justify-between items-center">

                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${stat.color} flex items-center justify-center text-white`}
                  >
                    <Icon size={28} />
                  </div>

                  <ArrowUpRight
                    className="text-emerald-500"
                    size={22}
                  />

                </div>

                <h2 className="mt-6 text-slate-500">
                  {stat.title}
                </h2>

                <p className="text-5xl font-bold mt-2 text-slate-800">
                  {stat.value}
                </p>

              </div>

            </div>
          );
        })}

      </div>

      {/* Widgets */}

      <div className="grid lg:grid-cols-2 gap-8">

        {/* Competitions */}

        <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">

          <div className="flex justify-between items-center mb-8">

            <h2 className="text-2xl font-bold">
              Recent Competitions
            </h2>

            <button className="text-blue-600 font-semibold">
              View All
            </button>

          </div>

          <div className="space-y-5">

            {competitions.map((competition) => (

              <div
                key={competition.name}
                className="flex justify-between items-center rounded-2xl bg-slate-50 p-5 hover:bg-blue-50 transition"
              >

                <div>

                  <p className="font-semibold">
                    {competition.name}
                  </p>

                  <p className="text-sm text-slate-500">
                    {competition.venue}
                  </p>

                </div>

                <span className="rounded-full bg-green-100 text-green-700 px-4 py-2 text-sm font-semibold">
                  {competition.status}
                </span>

              </div>

            ))}

          </div>

        </div>

        {/* Fixtures */}

        <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">

          <div className="flex justify-between items-center mb-8">

            <h2 className="text-2xl font-bold">
              Upcoming Fixtures
            </h2>

            <CalendarDays
              className="text-blue-600"
              size={24}
            />

          </div>

          <div className="space-y-5">

            {fixtures.map((fixture) => (

              <div
                key={fixture.teams}
                className="flex justify-between items-center rounded-2xl bg-slate-50 p-5 hover:bg-blue-50 transition"
              >

                <div>

                  <p className="font-semibold">
                    {fixture.teams}
                  </p>

                  <p className="text-sm text-slate-500">
                    Main Astro
                  </p>

                </div>

                <div className="flex items-center gap-2 text-blue-700 font-semibold">

                  <Clock3 size={18} />

                  {fixture.time}

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* Quick Actions */}

      <div className="bg-gradient-to-r from-blue-700 to-blue-600 rounded-3xl text-white p-8 shadow-xl">

        <h2 className="text-3xl font-bold">
          Quick Actions
        </h2>

        <p className="text-blue-100 mt-2">
          Jump straight into your most common tasks.
        </p>

        <div className="grid md:grid-cols-4 gap-5 mt-8">

          <button className="bg-white/10 hover:bg-white/20 rounded-2xl p-5 text-left transition">
            ➕ New Competition
          </button>

          <button className="bg-white/10 hover:bg-white/20 rounded-2xl p-5 text-left transition">
            📅 Create Fixture
          </button>

          <button className="bg-white/10 hover:bg-white/20 rounded-2xl p-5 text-left transition">
            👥 Register Team
          </button>

          <button className="bg-white/10 hover:bg-white/20 rounded-2xl p-5 text-left transition">
            📊 Generate Report
          </button>

        </div>

      </div>

    </div>
  );
}