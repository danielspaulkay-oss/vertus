"use client";

import Link from "next/link";
import {
  Eye,
  MapPin,
  Clock3,
  Users,
} from "lucide-react";

import FixtureStatusBadge from "./FixtureStatusBadge";

type Fixture = {
  id: number;
  time: string;
  date: string;
  homeTeam: string;
  awayTeam: string;
  venue: string;
  pitch: string;
  status: "Scheduled" | "Live" | "Finished" | "Postponed" | "Cancelled";
  homeScore: number;
  awayScore: number;
  officials: number;
};

type Props = {
  competitionId: string;
  fixtures: Fixture[];
};

export default function FixtureTable({
  competitionId,
  fixtures,
}: Props) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">

      <table className="w-full">

        <thead className="bg-slate-100">

          <tr>

            <th className="px-6 py-4 text-left">Time</th>

            <th className="px-6 py-4 text-left">Fixture</th>

            <th className="px-6 py-4 text-left">Venue</th>

            <th className="px-6 py-4 text-center">Score</th>

            <th className="px-6 py-4 text-center">Officials</th>

            <th className="px-6 py-4 text-center">Status</th>

            <th className="px-6 py-4 text-center">Action</th>

          </tr>

        </thead>

        <tbody>

          {fixtures.map((fixture) => (

            <tr
              key={fixture.id}
              className="border-t hover:bg-slate-50 transition"
            >

              <td className="px-6 py-5">

                <div className="flex items-center gap-2">

                  <Clock3 size={16} />

                  <div>

                    <div className="font-semibold">
                      {fixture.time}
                    </div>

                    <div className="text-xs text-slate-500">
                      {fixture.date}
                    </div>

                  </div>

                </div>

              </td>

              <td className="px-6 py-5">

                <div className="font-semibold">
                  {fixture.homeTeam}
                </div>

                <div className="text-sm text-slate-500">
                  vs
                </div>

                <div className="font-semibold">
                  {fixture.awayTeam}
                </div>

              </td>

              <td className="px-6 py-5">

                <div className="flex items-center gap-2">

                  <MapPin size={16} />

                  <div>

                    <div>{fixture.venue}</div>

                    <div className="text-xs text-slate-500">
                      {fixture.pitch}
                    </div>

                  </div>

                </div>

              </td>

              <td className="px-6 py-5 text-center font-bold text-lg">

                {fixture.homeScore} - {fixture.awayScore}

              </td>

              <td className="px-6 py-5 text-center">

                <div className="inline-flex items-center gap-2">

                  <Users size={16} />

                  {fixture.officials}

                </div>

              </td>

              <td className="px-6 py-5 text-center">

                <FixtureStatusBadge
                  status={fixture.status}
                />

              </td>

              <td className="px-6 py-5 text-center">

                <Link
                  href={`/competitions/${competitionId}/fixtures/${fixture.id}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                  <Eye size={16} />
                  Open
                </Link>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}