"use client";

import {
  Activity,
  Flag,
  Goal,
  ShieldAlert,
  Timer,
} from "lucide-react";

import { MatchQuarter, MatchStatus } from "@/types/match";

type Props = {
  homeTeam: string;
  awayTeam: string;

  homeScore: number;
  awayScore: number;

  quarter: MatchQuarter;
  matchTime: string;
  status: MatchStatus;

  homePenaltyCorners: number;
  awayPenaltyCorners: number;

  homeCards: number;
  awayCards: number;

  homeCircleEntries: number;
  awayCircleEntries: number;

  homePossession: number;
  awayPossession: number;
};

export default function MatchScoreboard({
  homeTeam,
  awayTeam,
  homeScore,
  awayScore,
  quarter,
  matchTime,
  status,
  homePenaltyCorners,
  awayPenaltyCorners,
  homeCards,
  awayCards,
  homeCircleEntries,
  awayCircleEntries,
  homePossession,
  awayPossession,
}: Props) {
  const badgeClass =
    status === "Live"
      ? "bg-green-600 text-white animate-pulse"
      : status === "Paused"
      ? "bg-yellow-500 text-white"
      : status === "Finished"
      ? "bg-slate-700 text-white"
      : status === "Scheduled"
      ? "bg-blue-600 text-white"
      : "bg-slate-500 text-white";

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">

      {/* Header */}

      <div className="bg-slate-900 px-8 py-5 text-white">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <Timer size={20} />

            <span className="font-semibold text-lg">
              Live Match Scoreboard
            </span>

          </div>

          <div
            className={`rounded-full px-5 py-2 text-sm font-bold ${badgeClass}`}
          >
            {status}
          </div>

        </div>

      </div>

      {/* Score */}

      <div className="grid grid-cols-3 items-center px-10 py-10">

        <div className="text-center">

          <h2 className="text-3xl font-bold text-slate-800">
            {homeTeam}
          </h2>

          <p className="mt-2 text-slate-500">
            Home
          </p>

        </div>

        <div className="text-center">

          <div className="text-7xl font-black text-blue-700">
            {homeScore} : {awayScore}
          </div>

          <div className="mt-5 flex justify-center gap-4">

            <span className="rounded-full bg-blue-100 px-4 py-2 font-semibold text-blue-700">
              {quarter}
            </span>

            <span className="rounded-full bg-green-100 px-4 py-2 font-semibold text-green-700">
              {matchTime}
            </span>

          </div>

        </div>

        <div className="text-center">

          <h2 className="text-3xl font-bold text-slate-800">
            {awayTeam}
          </h2>

          <p className="mt-2 text-slate-500">
            Away
          </p>

        </div>

      </div>

      {/* Statistics */}

      <div className="grid gap-6 border-t bg-slate-50 p-8 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          icon={<Flag size={22} />}
          title="Penalty Corners"
          left={homePenaltyCorners}
          right={awayPenaltyCorners}
        />

        <StatCard
          icon={<ShieldAlert size={22} />}
          title="Cards"
          left={homeCards}
          right={awayCards}
        />

        <StatCard
          icon={<Goal size={22} />}
          title="Circle Entries"
          left={homeCircleEntries}
          right={awayCircleEntries}
        />

        <StatCard
          icon={<Activity size={22} />}
          title="Possession"
          left={`${homePossession}%`}
          right={`${awayPossession}%`}
        />

      </div>

    </div>
  );
}

type StatCardProps = {
  icon: React.ReactNode;
  title: string;
  left: number | string;
  right: number | string;
};

function StatCard({
  icon,
  title,
  left,
  right,
}: StatCardProps) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow">

      <div className="mb-5 flex items-center gap-3 text-slate-600">

        {icon}

        <span className="font-semibold">
          {title}
        </span>

      </div>

      <div className="flex items-center justify-between">

        <span className="text-3xl font-black text-blue-700">
          {left}
        </span>

        <span className="text-slate-400 font-semibold">
          vs
        </span>

        <span className="text-3xl font-black text-red-700">
          {right}
        </span>

      </div>

    </div>
  );
}