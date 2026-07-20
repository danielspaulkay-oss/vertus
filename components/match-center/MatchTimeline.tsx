import {
  Play,
  Goal,
  ShieldAlert,
  Flag,
  ArrowLeftRight,
  Trophy,
} from "lucide-react";

export type MatchEvent = {
  id: number;
  minute: string;
  type:
    | "start"
    | "goal"
    | "green"
    | "yellow"
    | "red"
    | "pc"
    | "sub"
    | "end";
  team: string;
  player?: string;
  description: string;
};

type Props = {
  events: MatchEvent[];
};

export default function MatchTimeline({
  events,
}: Props) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-xl">

      {/* Header */}

      <div className="border-b border-slate-200 px-8 py-6">

        <h2 className="text-2xl font-bold text-slate-800">
          Match Timeline
        </h2>

        <p className="mt-1 text-slate-500">
          Chronological match events
        </p>

      </div>

      {/* Timeline */}

      <div className="p-8">

        <div className="relative">

          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-200" />

          <div className="space-y-8">

            {events.map((event) => (
              <div
                key={event.id}
                className="relative flex gap-6"
              >
                {/* Icon */}

                <div
                  className={`z-10 flex h-12 w-12 items-center justify-center rounded-full text-white ${getColour(
                    event.type
                  )}`}
                >
                  {getIcon(event.type)}
                </div>

                {/* Event */}

                <div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 p-5">

                  <div className="flex items-center justify-between">

                    <div>

                      <h3 className="text-lg font-bold text-slate-800">
                        {event.description}
                      </h3>

                      {event.player && (
                        <p className="mt-1 text-slate-600">
                          {event.player}
                        </p>
                      )}

                      <p className="mt-2 text-sm text-slate-500">
                        {event.team}
                      </p>

                    </div>

                    <div className="rounded-xl bg-blue-600 px-4 py-2 font-bold text-white">

                      {event.minute}

                    </div>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

function getIcon(type: MatchEvent["type"]) {
  switch (type) {
    case "start":
      return <Play size={20} />;

    case "goal":
      return <Goal size={20} />;

    case "green":
    case "yellow":
    case "red":
      return <ShieldAlert size={20} />;

    case "pc":
      return <Flag size={20} />;

    case "sub":
      return <ArrowLeftRight size={20} />;

    case "end":
      return <Trophy size={20} />;

    default:
      return <Play size={20} />;
  }
}

function getColour(type: MatchEvent["type"]) {
  switch (type) {
    case "start":
      return "bg-blue-600";

    case "goal":
      return "bg-green-600";

    case "green":
      return "bg-green-500";

    case "yellow":
      return "bg-yellow-500";

    case "red":
      return "bg-red-600";

    case "pc":
      return "bg-purple-600";

    case "sub":
      return "bg-orange-600";

    case "end":
      return "bg-slate-700";

    default:
      return "bg-slate-500";
  }
}