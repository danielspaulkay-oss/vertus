import {
  CalendarDays,
  PlayCircle,
  CheckCircle2,
  Clock3,
} from "lucide-react";

type Props = {
  scheduled: number;
  live: number;
  finished: number;
  upcoming: number;
};

export default function FixtureStats({
  scheduled,
  live,
  finished,
  upcoming,
}: Props) {
  const cards = [
    {
      title: "Scheduled",
      value: scheduled,
      icon: CalendarDays,
      colour: "bg-blue-600",
    },
    {
      title: "Live",
      value: live,
      icon: PlayCircle,
      colour: "bg-green-600",
    },
    {
      title: "Finished",
      value: finished,
      icon: CheckCircle2,
      colour: "bg-slate-700",
    },
    {
      title: "Upcoming",
      value: upcoming,
      icon: Clock3,
      colour: "bg-orange-600",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  {card.title}
                </p>

                <h2 className="mt-2 text-4xl font-bold text-slate-800">
                  {card.value}
                </h2>
              </div>

              <div
                className={`rounded-2xl p-4 text-white ${card.colour}`}
              >
                <Icon size={28} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}