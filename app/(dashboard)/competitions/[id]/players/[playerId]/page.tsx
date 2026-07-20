import PlayerProfileHeader from "@/components/players/PlayerProfileHeader";
import PlayerStatsGrid from "@/components/players/PlayerStatsGrid";
import PlayerOverview from "@/components/players/PlayerOverview";
import PlayerMedical from "@/components/players/PlayerMedical";

type Props = {
  params: {
    id: string;
    playerId: string;
  };
};

export default function PlayerProfilePage({ params }: Props) {
  return (
    <div className="space-y-8">

      {/* Player Header */}

      <PlayerProfileHeader
        competitionId={params.id}
        playerId={params.playerId}
        name="John Smith"
        team="Limpopo Boys"
        position="Forward"
        shirt={10}
        status="Active"
      />

      {/* Statistics */}

      <PlayerStatsGrid
        goals={7}
        assists={5}
        matches={12}
        minutes={540}
        cards={1}
        rating={8.9}
        playerOfTheMatch={3}
        cleanSheets={0}
      />

      {/* Overview & Medical */}

      <div className="grid lg:grid-cols-2 gap-8">

        <PlayerOverview
          firstName="John"
          lastName="Smith"
          gender="Male"
          dob="15 March 2008"
          school="Louis Trichardt High School"
          province="Limpopo"
          team="Limpopo Boys"
          position="Forward"
          shirt={10}
          phone="+27 82 123 4567"
          email="john.smith@email.com"
        />

        <PlayerMedical
          medicalConditions="None"
          allergies="None"
          bloodGroup="O+"
          medicalAid="Discovery Health"
          emergencyContact="Paul Daniels"
          emergencyNumber="+27 82 123 4567"
        />

      </div>

      {/* Recent Matches */}

      <div className="rounded-3xl bg-white shadow-lg">

        <div className="border-b px-8 py-6">

          <h2 className="text-2xl font-bold text-slate-800">
            Recent Matches
          </h2>

          <p className="text-slate-500 mt-1">
            Latest appearances in this competition
          </p>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-50">

              <tr>

                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                  Date
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                  Match
                </th>

                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-600">
                  Goals
                </th>

                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-600">
                  Assists
                </th>

                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-600">
                  Cards
                </th>

                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-600">
                  Minutes
                </th>

              </tr>

            </thead>

            <tbody>

              <tr className="border-t hover:bg-slate-50 transition">

                <td className="px-6 py-5">
                  08 Jul 2026
                </td>

                <td className="px-6 py-5 font-medium">
                  Limpopo vs Western Cape
                </td>

                <td className="px-6 py-5 text-center">
                  2
                </td>

                <td className="px-6 py-5 text-center">
                  1
                </td>

                <td className="px-6 py-5 text-center">
                  🟨
                </td>

                <td className="px-6 py-5 text-center">
                  60
                </td>

              </tr>

              <tr className="border-t hover:bg-slate-50 transition">

                <td className="px-6 py-5">
                  06 Jul 2026
                </td>

                <td className="px-6 py-5 font-medium">
                  Limpopo vs KZN Inland
                </td>

                <td className="px-6 py-5 text-center">
                  1
                </td>

                <td className="px-6 py-5 text-center">
                  0
                </td>

                <td className="px-6 py-5 text-center">
                  —
                </td>

                <td className="px-6 py-5 text-center">
                  60
                </td>

              </tr>

              <tr className="border-t hover:bg-slate-50 transition">

                <td className="px-6 py-5">
                  04 Jul 2026
                </td>

                <td className="px-6 py-5 font-medium">
                  Limpopo vs Free State
                </td>

                <td className="px-6 py-5 text-center">
                  0
                </td>

                <td className="px-6 py-5 text-center">
                  2
                </td>

                <td className="px-6 py-5 text-center">
                  —
                </td>

                <td className="px-6 py-5 text-center">
                  60
                </td>

              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}