"use client";

import { CalendarDays, Clock3, MapPin, Wifi } from "lucide-react";
import { MatchStatus } from "@/types/match";

type Props = {
  competition: string;
  homeTeam: string;
  awayTeam: string;
  venue: string;
  pitch: string;
  date: string;
  time: string;
  status: MatchStatus;
};

export default function MatchHeader({
  competition,
  homeTeam,
  awayTeam,
  venue,
  pitch,
  date,
  time,
  status,
}: Props) {
  const badgeClass =
    status === "Live"
      ? "bg-green-600 animate-pulse text-white"
      : status === "Finished"
      ? "bg-slate-700 text-white"
      : status === "Paused"
      ? "bg-yellow-500 text-white"
      : status === "Not Started"
      ? "bg-slate-500 text-white"
      : "bg-blue-600 text-white";

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
      <div className="bg-gradient-to-r from-blue-700 to-blue-500 px-8 py-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-widest text-blue-100">
              Competition
            </p>

            <h1 className="text-3xl font-bold">{competition}</h1>
          </div>

          <div className={`rounded-full px-5 py-2 font-semibold ${badgeClass}`}>
            <div className="flex items-center gap-2">
              {status === "Live" && <Wifi size={16} />}
              {status}
            </div>
          </div>
        </div>
      </div>

      <div className="px-8 py-8">
        <div className="grid items-center gap-8 lg:grid-cols-3">
          <div className="text-center">
            <h2 className="text-3xl font-bold">{homeTeam}</h2>
            <p className="mt-2 text-slate-500">Home</p>
          </div>

          <div className="text-center">
            <div className="text-5xl font-black text-slate-300">VS</div>
          </div>

          <div className="text-center">
            <h2 className="text-3xl font-bold">{awayTeam}</h2>
            <p className="mt-2 text-slate-500">Away</p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-4">
          <InfoCard
            icon={<CalendarDays className="text-blue-600" />}
            label="Date"
            value={date}
          />

          <InfoCard
            icon={<Clock3 className="text-blue-600" />}
            label="Time"
            value={time}
          />

          <InfoCard
            icon={<MapPin className="text-blue-600" />}
            label="Venue"
            value={venue}
          />

          <InfoCard
            icon={<MapPin className="text-blue-600" />}
            label="Pitch"
            value={pitch}
          />
        </div>
      </div>
    </div>
  );
}

type InfoCardProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
};

function InfoCard({ icon, label, value }: InfoCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
      {icon}

      <div>
        <p className="text-xs uppercase text-slate-500">{label}</p>
        <p className="font-semibold">{value}</p>
      </div>
    </div>
  );
}