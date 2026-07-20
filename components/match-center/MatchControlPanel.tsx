"use client";

import {
  Play,
  Pause,
  Square,
  SkipForward,
  RotateCcw,
  Clock3,
  Trophy,
} from "lucide-react";

import { MatchQuarter, MatchStatus } from "@/types/match";

type Props = {
  status: MatchStatus;
  quarter: MatchQuarter;
  clock: string;

  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onNextQuarter: () => void;
  onReset: () => void;
  onFinish: () => void;
};

export default function MatchControlPanel({
  status,
  quarter,
  clock,
  onStart,
  onPause,
  onResume,
  onNextQuarter,
  onReset,
  onFinish,
}: Props) {
  return (
    <div className="space-y-8">

      {/* Match Status */}

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-3xl font-bold text-slate-800">
              Match Control Centre
            </h2>

            <p className="mt-2 text-slate-500">
              Live control of the hockey match.
            </p>

          </div>

          <div className="flex gap-4">

            <div className="rounded-2xl bg-blue-50 px-6 py-4 text-center">

              <p className="text-xs uppercase text-slate-500">
                Quarter
              </p>

              <p className="mt-2 text-3xl font-black text-blue-700">
                {quarter}
              </p>

            </div>

            <div className="rounded-2xl bg-green-50 px-6 py-4 text-center">

              <p className="text-xs uppercase text-slate-500">
                Clock
              </p>

              <p className="mt-2 text-3xl font-black text-green-700">
                {clock}
              </p>

            </div>

            <div className="rounded-2xl bg-red-50 px-6 py-4 text-center">

              <p className="text-xs uppercase text-slate-500">
                Status
              </p>

              <p className="mt-2 text-xl font-black text-red-600">
                {status}
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* Match Controls */}

      <div className="grid grid-cols-2 gap-5 lg:grid-cols-3">

        <button
          onClick={onStart}
          className="rounded-2xl bg-green-600 p-6 text-white transition hover:bg-green-700 active:scale-95"
        >
          <Play className="mx-auto mb-3" size={34} />

          <div className="font-bold">
            Start Match
          </div>

        </button>

        <button
          onClick={onPause}
          className="rounded-2xl bg-yellow-500 p-6 text-white transition hover:bg-yellow-600 active:scale-95"
        >
          <Pause className="mx-auto mb-3" size={34} />

          <div className="font-bold">
            Pause
          </div>

        </button>

        <button
          onClick={onResume}
          className="rounded-2xl bg-blue-600 p-6 text-white transition hover:bg-blue-700 active:scale-95"
        >
          <Play className="mx-auto mb-3" size={34} />

          <div className="font-bold">
            Resume
          </div>

        </button>

        <button
          onClick={onNextQuarter}
          className="rounded-2xl bg-purple-600 p-6 text-white transition hover:bg-purple-700 active:scale-95"
        >
          <SkipForward className="mx-auto mb-3" size={34} />

          <div className="font-bold">
            Next Quarter
          </div>

        </button>

        <button
          onClick={onReset}
          className="rounded-2xl bg-slate-700 p-6 text-white transition hover:bg-slate-800 active:scale-95"
        >
          <RotateCcw className="mx-auto mb-3" size={34} />

          <div className="font-bold">
            Reset Match
          </div>

        </button>

        <button
          onClick={onFinish}
          className="rounded-2xl bg-red-600 p-6 text-white transition hover:bg-red-700 active:scale-95"
        >
          <Square className="mx-auto mb-3" size={34} />

          <div className="font-bold">
            Finish Match
          </div>

        </button>

      </div>

      {/* Live Match Information */}

      <div className="grid gap-6 lg:grid-cols-3">

        <InfoCard
          icon={<Clock3 className="text-blue-600" size={28} />}
          title="Match Clock"
          value={clock}
        />

        <InfoCard
          icon={<Trophy className="text-purple-600" size={28} />}
          title="Current Quarter"
          value={quarter}
        />

        <InfoCard
          icon={<Play className="text-green-600" size={28} />}
          title="Current Status"
          value={status}
        />

      </div>

    </div>
  );
}

type InfoCardProps = {
  icon: React.ReactNode;
  title: string;
  value: string;
};

function InfoCard({
  icon,
  title,
  value,
}: InfoCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg">

      <div className="flex items-center gap-3">

        {icon}

        <span className="font-semibold text-slate-600">
          {title}
        </span>

      </div>

      <div className="mt-5 text-4xl font-black text-slate-800">
        {value}
      </div>

    </div>
  );
}