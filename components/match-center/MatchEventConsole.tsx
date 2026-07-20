"use client";

import {
  Goal,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Repeat,
  Timer,
  Flag,
  Activity,
} from "lucide-react";

import MatchEventButton from "./MatchEventButton";

export default function MatchEventConsole() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg">

      <h2 className="mb-6 text-2xl font-bold">
        Match Events
      </h2>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

        <MatchEventButton
          title="Goal"
          icon={<Goal size={30} />}
          color="bg-green-600"
        />

        <MatchEventButton
          title="Green Card"
          icon={<ShieldCheck size={30} />}
          color="bg-green-500"
        />

        <MatchEventButton
          title="Yellow Card"
          icon={<ShieldAlert size={30} />}
          color="bg-yellow-500"
        />

        <MatchEventButton
          title="Red Card"
          icon={<ShieldAlert size={30} />}
          color="bg-red-600"
        />

        <MatchEventButton
          title="Penalty Corner"
          icon={<Flag size={30} />}
          color="bg-blue-600"
        />

        <MatchEventButton
          title="Substitution"
          icon={<Repeat size={30} />}
          color="bg-purple-600"
        />

        <MatchEventButton
          title="Timeout"
          icon={<Timer size={30} />}
          color="bg-orange-600"
        />

        <MatchEventButton
          title="Video Referral"
          icon={<RotateCcw size={30} />}
          color="bg-slate-700"
        />

      </div>

      <div className="mt-4">

        <MatchEventButton
          title="Injury"
          icon={<Activity size={30} />}
          color="bg-pink-600"
        />

      </div>

    </div>
  );
}