import {
  Trophy,
  Activity,
 Clock3,
  ShieldAlert,
  Goal,
  Star,
  Timer,
  Award,
} from "lucide-react";

type PlayerStatsGridProps = {
  goals: number;
  assists: number;
  matches: number;
  minutes: number;
  cards: number;
  rating: number;
  playerOfTheMatch: number;
  cleanSheets?: number;
};

export default function PlayerStatsGrid({
  goals,
  assists,
  matches,
  minutes,
  cards,
  rating,
  playerOfTheMatch,
  cleanSheets = 0,
}: PlayerStatsGridProps) {
  const stats = [
    {
      title: "Goals",
      value: goals,
      icon: <Goal size={28} />,
      color: "bg-yellow-500",
    },
    {
      title: "Assists",
      value: assists,
      icon: <Trophy size={28} />,
      color: "bg-green-600",
    },
    {
      title: "Matches",
      value: matches,
      icon: <Activity size={28} />,
      color: "bg-blue-600",
    },
    {
      title: "Minutes",
      value: minutes,
      icon: <Clock3 size={28} />,
      color: "bg-indigo-600",
    },
    {
      title: "Cards",
      value: cards,
      icon: <ShieldAlert size={28} />,
      color: "bg-red-600",
    },
    {
      title: "Rating",
      value: rating.toFixed(1),
      icon: <Star size={28} />,
      color: "bg-purple-600",
    },
    {
      title: "Player of Match",
      value: playerOfTheMatch,
      icon: <Award size={28} />,
      color: "bg-orange-500",
    },
    {
      title: "Clean Sheets",
      value: cleanSheets,
      icon: <Timer size={28} />,
      color: "bg-cyan-600",
    },
  ];

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
        >
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-2xl ${stat.color} text-white transition-transform duration-300 group-hover:scale-110`}
          >
            {stat.icon}
          </div>

          <p className="mt-5 text-sm font-medium text-slate-500">
            {stat.title}
          </p>

          <h2 className="mt-2 text-4xl font-bold text-slate-800">
            {stat.value}
          </h2>
        </div>
      ))}
    </div>
  );
}