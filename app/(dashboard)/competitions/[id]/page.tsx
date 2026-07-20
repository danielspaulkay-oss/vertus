"use client";

import { use } from "react";

import {
  Users,
  UserSquare2,
  CalendarDays,
  Shield,
  Trophy,
  BarChart3,
} from "lucide-react";

import CompetitionHeader from "@/components/competition/CompetitionHeader";
import CompetitionSidebar from "@/components/competition/CompetitionSidebar";
import CompetitionStatCard from "@/components/competition/CompetitionStatCard";
import CompetitionModuleCard from "@/components/competition/CompetitionModuleCard";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default function CompetitionDashboard({
  params,
}: Props) {
  const { id: competitionId } = use(params);

  return (
    <div className="space-y-8">
      <CompetitionHeader
        title="SA Schools Hockey U18 IPT"
        venue="Hilton College"
        dates="3 Jul - 8 Jul 2026"
        status="LIVE"
      />

      <div className="flex gap-8">
        <CompetitionSidebar competitionId={competitionId} />

        <div className="flex-1 space-y-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            <CompetitionStatCard
              title="Teams"
              value={16}
              subtitle="Registered"
              color="bg-blue-600"
              icon={<Users size={30} />}
            />

            <CompetitionStatCard
              title="Players"
              value={288}
              subtitle="Registered"
              color="bg-green-600"
              icon={<UserSquare2 size={30} />}
            />

            <CompetitionStatCard
              title="Fixtures"
              value={120}
              subtitle="Generated"
              color="bg-orange-600"
              icon={<CalendarDays size={30} />}
            />

            <CompetitionStatCard
              title="Officials"
              value={28}
              subtitle="Allocated"
              color="bg-purple-600"
              icon={<Shield size={30} />}
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <CompetitionModuleCard
              title="Teams"
              description="Register, edit and manage participating teams."
              href={`/competitions/${competitionId}/teams`}
              icon={<Users size={32} />}
              color="bg-blue-600"
              count={16}
            />

            <CompetitionModuleCard
              title="Players"
              description="Manage players, shirt numbers and eligibility."
              href={`/competitions/${competitionId}/players`}
              icon={<UserSquare2 size={32} />}
              color="bg-green-600"
              count={288}
            />

            <CompetitionModuleCard
              title="Fixtures"
              description="Generate and manage the match schedule."
              href={`/competitions/${competitionId}/fixtures`}
              icon={<CalendarDays size={32} />}
              color="bg-orange-600"
              count={120}
            />

            <CompetitionModuleCard
              title="Officials"
              description="Allocate umpires and technical officials."
              href={`/competitions/${competitionId}/officials`}
              icon={<Shield size={32} />}
              color="bg-purple-600"
              count={28}
            />

            <CompetitionModuleCard
              title="Results"
              description="Capture scores, cards and match outcomes."
              href={`/competitions/${competitionId}/results`}
              icon={<Trophy size={32} />}
              color="bg-yellow-500"
            />

            <CompetitionModuleCard
              title="Standings"
              description="View pool tables, rankings and statistics."
              href={`/competitions/${competitionId}/standings`}
              icon={<BarChart3 size={32} />}
              color="bg-red-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
}