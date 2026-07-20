"use client";

import { use } from "react";

import useMatchClock from "@/hooks/useMatchClock";

import MatchHeader from "@/components/match-center/MatchHeader";
import MatchScoreboard from "@/components/match-center/MatchScoreboard";
import MatchControlPanel from "@/components/match-center/MatchControlPanel";

type Props = {
  params: Promise<{
    id: string;
    fixtureId: string;
  }>;
};

export default function MatchCentrePage({
  params,
}: Props) {
  const { id, fixtureId } = use(params);

  const {
    status,
    quarter,
    clock,

    startMatch,
    pauseMatch,
    resumeMatch,
    nextQuarter,
    resetMatch,
    finishMatch,
  } = useMatchClock();

  return (
    <div className="space-y-8">

      <MatchHeader
        competition="SA Schools Hockey U18 IPT"
        homeTeam="Limpopo"
        awayTeam="Western Cape"
        venue="Hilton College"
        pitch="Turf A"
        date="03 July 2026"
        time="08:00"
        status={status}
      />

      <MatchScoreboard
        homeTeam="Limpopo"
        awayTeam="Western Cape"
        homeScore={0}
        awayScore={0}
        quarter={quarter}
        matchTime={clock}
        status={status}
        homePenaltyCorners={0}
        awayPenaltyCorners={0}
        homeCards={0}
        awayCards={0}
        homeCircleEntries={0}
        awayCircleEntries={0}
        homePossession={50}
        awayPossession={50}
      />

      <MatchControlPanel
        status={status}
        quarter={quarter}
        clock={clock}
        onStart={startMatch}
        onPause={pauseMatch}
        onResume={resumeMatch}
        onNextQuarter={nextQuarter}
        onReset={resetMatch}
        onFinish={finishMatch}
      />

    </div>
  );
}