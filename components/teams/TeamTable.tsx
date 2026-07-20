"use client";

import Link from "next/link";
import {
  Eye,
  Pencil,
  Trash2,
  Users,
} from "lucide-react";

type Team = {
  id: string;
  name: string;
  province: string;
  pool: string;
  players: number;
  coaches: number;
  status: "Active" | "Pending";
};

type Props = {
  teams: Team[];
};

export default function TeamTable({ teams }: Props) {
  return (
    <div className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-slate-50">

            <tr>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Team
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Province
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Pool
              </th>

              <th className="px-6 py-4 text-center text-sm font-semibold text-slate-600">
                Players
              </th>

              <th className="px-6 py-4 text-center text-sm font-semibold text-slate-600">
                Coaches
              </th>

              <th className="px-6 py-4 text-center text-sm font-semibold text-slate-600">
                Status
              </th>

              <th className="px-6 py-4 text-center text-sm font-semibold text-slate-600">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {teams.map((team) => (

              <tr
                key={team.id}
                className="border-t hover:bg-slate-50 transition"
              >

                <td className="px-6 py-5">

                  <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center">

                      <Users size={22} />

                    </div>

                    <div>

                      <p className="font-semibold text-slate-800">
                        {team.name}
                      </p>

                    </div>

                  </div>

                </td>

                <td className="px-6 py-5">
                  {team.province}
                </td>

                <td className="px-6 py-5">
                  {team.pool}
                </td>

                <td className="px-6 py-5 text-center font-semibold">
                  {team.players}
                </td>

                <td className="px-6 py-5 text-center font-semibold">
                  {team.coaches}
                </td>

                <td className="px-6 py-5 text-center">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      team.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {team.status}
                  </span>

                </td>

                <td className="px-6 py-5">

                  <div className="flex justify-center gap-3">

                    <Link
                      href={`/teams/${team.id}`}
                      className="p-2 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-700"
                    >
                      <Eye size={18} />
                    </Link>

                    <button className="p-2 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-700">
                      <Pencil size={18} />
                    </button>

                    <button className="p-2 rounded-lg bg-red-100 hover:bg-red-200 text-red-700">
                      <Trash2 size={18} />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}