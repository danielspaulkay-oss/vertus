"use client";

import { Trophy, Star, Users, Goal } from "lucide-react";

import AnalyticsHeader from "@/components/analytics/AnalyticsHeader";
import AnalyticsGrid from "@/components/analytics/AnalyticsGrid";
import StatCard from "@/components/analytics/StatCard";
import LinePerformanceChart from "@/components/analytics/LinePerformanceChart";
import BarPerformanceChart from "@/components/analytics/BarPerformanceChart";
import AreaPerformanceChart from "@/components/analytics/AreaPerformanceChart";

import {
  playerSummary,
  goalsPerMatch,
  playerRating,
  minutesPlayed,
} from "@/lib/analytics/playerAnalytics";

export default function PlayerPerformanceChart() {
  return (
    <>
      <AnalyticsHeader
        title="Performance Analytics"
        description="Player performance across all matches."
      />

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        <StatCard
          title="Goals"
          value={playerSummary.goals}
          subtitle="Season Total"
          icon={<Goal size={26} />}
          color="bg-yellow-500"
        />

        <StatCard
          title="Assists"
          value={playerSummary.assists}
          subtitle="Season Total"
          icon={<Users size={26} />}
          color="bg-green-600"
        />

        <StatCard
          title="Matches"
          value={playerSummary.matches}
          subtitle="Played"
          icon={<Trophy size={26} />}
          color="bg-blue-600"
        />

        <StatCard
          title="Rating"
          value={playerSummary.rating}
          subtitle="Average"
          icon={<Star size={26} />}
          color="bg-purple-600"
        />

      </div>

      <AnalyticsGrid>

        <LinePerformanceChart
          title="Goals Per Match"
          data={goalsPerMatch}
        />

        <BarPerformanceChart
          title="Player Rating"
          data={playerRating}
        />

        <AreaPerformanceChart
          title="Minutes Played"
          data={minutesPlayed}
        />

      </AnalyticsGrid>

    </>
  );
}