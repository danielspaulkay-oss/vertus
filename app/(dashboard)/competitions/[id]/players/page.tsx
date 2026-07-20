import Link from "next/link";
import { Plus } from "lucide-react";

import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";

type Props = {
  params: {
    id: string;
  };
};

const players = [
  {
    id: 1,
    name: "John Smith",
    team: "Limpopo Boys",
    position: "Forward",
    shirt: 10,
    goals: 7,
    status: "Active",
  },
  {
    id: 2,
    name: "Michael Brown",
    team: "Western Cape Boys",
    position: "Midfielder",
    shirt: 8,
    goals: 3,
    status: "Active",
  },
  {
    id: 3,
    name: "David Williams",
    team: "Gauteng North",
    position: "Goalkeeper",
    shirt: 1,
    goals: 0,
    status: "Pending",
  },
];

export default function PlayersPage({ params }: Props) {
  const competitionId = params.id;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Players"
        description="Manage all registered players in this competition."
        action={
          <Link href={`/competitions/${competitionId}/players/new`}>
            <Button>
              <Plus size={18} className="mr-2" />
              Register Player
            </Button>
          </Link>
        }
      />

      <div className="rounded-3xl border border-slate-200 bg-white shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                  #
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                  Player
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                  Team
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                  Position
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-600">
                  Shirt
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-600">
                  Goals
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-600">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {players.map((player) => (
                <tr
                  key={player.id}
                  className="border-t hover:bg-slate-50 transition"
                >
                  <td className="px-6 py-5">{player.id}</td>

                  <td className="px-6 py-5 font-semibold text-slate-800">
                    {player.name}
                  </td>

                  <td className="px-6 py-5">{player.team}</td>

                  <td className="px-6 py-5">{player.position}</td>

                  <td className="px-6 py-5 text-center font-semibold">
                    {player.shirt}
                  </td>

                  <td className="px-6 py-5 text-center font-semibold">
                    {player.goals}
                  </td>

                  <td className="px-6 py-5 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        player.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {player.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}