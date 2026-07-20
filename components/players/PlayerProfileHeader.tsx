import Link from "next/link";
import {
  ArrowLeft,
  User,
  Pencil,
  Trash2,
  ShieldCheck,
} from "lucide-react";

import Button from "@/components/ui/Button";

type PlayerProfileHeaderProps = {
  competitionId: string;
  playerId: string;
  name: string;
  team: string;
  position: string;
  shirt: number;
  status: "Active" | "Inactive";
};

export default function PlayerProfileHeader({
  competitionId,
  playerId,
  name,
  team,
  position,
  shirt,
  status,
}: PlayerProfileHeaderProps) {
  return (
    <div className="space-y-6">

      {/* Back */}

      <Link href={`/competitions/${competitionId}/players`}>
        <Button variant="outline">
          <ArrowLeft size={18} className="mr-2" />
          Back to Players
        </Button>
      </Link>

      {/* Header */}

      <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 p-8 text-white shadow-xl">

        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

          {/* Left */}

          <div className="flex items-center gap-6">

            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white text-blue-700 shadow-xl">

              <User size={56} />

            </div>

            <div>

              <h1 className="text-4xl font-bold">
                {name}
              </h1>

              <p className="mt-2 text-blue-100 text-lg">
                {team}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">

                <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
                  🏑 {position}
                </span>

                <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
                  👕 #{shirt}
                </span>

                <span
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
                    status === "Active"
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}
                >
                  <ShieldCheck size={16} />
                  {status}
                </span>

              </div>

            </div>

          </div>

          {/* Right */}

          <div className="flex gap-4">

            <Button>
              <Pencil size={18} className="mr-2" />
              Edit Player
            </Button>

            <Button variant="outline">
              <Trash2 size={18} className="mr-2" />
              Delete
            </Button>

          </div>

        </div>

      </div>

    </div>
  );
}