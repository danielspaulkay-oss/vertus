"use client";

import { useState } from "react";

import useMatchClock from "@/hooks/useMatchClock";

import MatchHeader from "@/components/match-center/MatchHeader";
import MatchScoreboard from "@/components/match-center/MatchScoreboard";
import MatchControlPanel from "@/components/match-center/MatchControlPanel";
import MatchTabs, {
  MatchTab,
} from "@/components/match-center/MatchTabs";
import MatchTimeline, {
  MatchEvent,
} from "@/components/match-center/MatchTimeline";

type Props = {
  params: {
    id: string;
    fixtureId: string;
  };
};

const events: MatchEvent[] = [
  {
    id: 1,
    minute: "00'",
    type: "start",
    team: "",
    description: "Match Started",
  },
  {
    id: 2,
    minute: "07'",
    type: "goal",
    team: "Limpopo",
    player: "John Smith",
    description: "Goal",
  },
  {
    id: 3,
    minute: "18'",
    type: "green",
    team: "Western Cape",
    player: "Michael Brown",
    description: "Green Card",
  },
];

export default function MatchCentrePage({}: Props) {
  const [tab, setTab] =
    useState<MatchTab>("overview");

  const {
    status,
    quarter,
    clock,

    startMatch,
    pauseMatch,
    resumeMatch,
    nextQuarter,
    finishMatch,
    resetMatch,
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

        homeScore={2}
        awayScore={1}

        quarter={quarter}
        matchTime={clock}
        status={status}

        homePenaltyCorners={4}
        awayPenaltyCorners={3}

        homeCards={1}
        awayCards={0}

        homeCircleEntries={15}
        awayCircleEntries={10}

        homePossession={56}
        awayPossession={44}
      />

      <MatchControlPanel
        status={status}
        quarter={quarter}
        clock={clock}

        onStart={startMatch}
        onPause={pauseMatch}
        onResume={resumeMatch}
        onNextQuarter={nextQuarter}
        onFinish={finishMatch}
        onReset={resetMatch}
      />

      <MatchTabs
        activeTab={tab}
        onChange={setTab}
      />

      {tab === "overview" && (
        <div className="grid gap-8 xl:grid-cols-3">

          <div className="xl:col-span-2">
            <MatchTimeline events={events} />
          </div>

          <div className="space-y-6">

            <OfficialsCard />

            <StatisticsCard />

          </div>

        </div>
      )}

      {tab === "timeline" && (
        <MatchTimeline events={events} />
      )}

      {tab === "statistics" && (
        <Placeholder title="Statistics Module" />
      )}

      {tab === "lineups" && (
        <Placeholder title="Line-ups Module" />
      )}

      {tab === "officials" && (
        <Placeholder title="Officials Module" />
      )}

      {tab === "report" && (
        <Placeholder title="Match Report Module" />
      )}

      {tab === "gallery" && (
        <Placeholder title="Gallery Module" />
      )}

    </div>
  );
}

function OfficialsCard() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg">

      <h2 className="mb-5 text-xl font-bold">
        Match Officials
      </h2>

      <Official
        role="Umpire 1"
        name="Sarah Jones"
      />

      <Official
        role="Umpire 2"
        name="Peter Adams"
      />

      <Official
        role="Reserve Umpire"
        name="James Brown"
      />

      <Official
        role="Technical Officer"
        name="Paul Daniels"
      />

    </div>
  );
}

function StatisticsCard() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg">

      <h2 className="mb-5 text-xl font-bold">
        Quick Statistics
      </h2>

      <Stat label="Shots" left={9} right={6} />

      <Stat
        label="Shots on Target"
        left={6}
        right={3}
      />

      <Stat
        label="Penalty Corners"
        left={4}
        right={3}
      />

      <Stat
        label="Cards"
        left={1}
        right={0}
      />

      <Stat
        label="Circle Entries"
        left={15}
        right={10}
      />

    </div>
  );
}

function Official({
  role,
  name,
}: {
  role: string;
  name: string;
}) {
  return (
    <div className="mb-3 rounded-xl bg-slate-50 p-4">

      <p className="text-sm text-slate-500">
        {role}
      </p>

      <p className="font-semibold">
        {name}
      </p>

    </div>
  );
}

function Stat({
  label,
  left,
  right,
}: {
  label: string;
  left: number;
  right: number;
}) {
  const total = left + right;
  const width =
    total === 0 ? 0 : (left / total) * 100;

  return (
    <div className="mb-5">

      <div className="mb-2 flex justify-between">

        <span className="font-bold">
          {left}
        </span>

        <span className="text-slate-500">
          {label}
        </span>

        <span className="font-bold">
          {right}
        </span>

      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-200">

        <div
          className="h-full rounded-full bg-blue-600"
          style={{ width: `${width}%` }}
        />

      </div>

    </div>
  );
}

function Placeholder({
  title,
}: {
  title: string;
}) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-20 text-center shadow-lg">

      <h2 className="text-3xl font-bold text-slate-700">
        {title}
      </h2>

      <p className="mt-3 text-slate-500">
        This module will be implemented next.
      </p>

    </div>
  );
}