"use client";

import { use, useState } from "react";

import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";

import FixtureStats from "@/components/fixtures/FixtureStats";
import FixtureFilters from "@/components/fixtures/FixtureFilters";
import FixtureTable from "@/components/fixtures/FixtureTable";

import { Plus } from "lucide-react";
import Link from "next/link";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

const fixtures = [
  {
    id: 1,
    date: "03 Jul 2026",
    time: "08:00",
    homeTeam: "Limpopo",
    awayTeam: "Western Cape",
    venue: "Hilton College",
    pitch: "Turf A",
    homeScore: 0,
    awayScore: 0,
    officials: 4,
    status: "Scheduled" as const,
  },
  {
    id: 2,
    date: "03 Jul 2026",
    time: "09:30",
    homeTeam: "Gauteng North",
    awayTeam: "Free State",
    venue: "Hilton College",
    pitch: "Turf B",
    homeScore: 2,
    awayScore: 1,
    officials: 4,
    status: "Live" as const,
  },
  {
    id: 3,
    date: "03 Jul 2026",
    time: "11:00",
    homeTeam: "KZN Inland",
    awayTeam: "Eastern Province",
    venue: "Hilton College",
    pitch: "Turf A",
    homeScore: 3,
    awayScore: 2,
    officials: 4,
    status: "Finished" as const,
  },
];

export default function FixturesPage({
  params,
}: Props) {
  const { id: competitionId } = use(params);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [venue, setVenue] = useState("");

  const filteredFixtures = fixtures.filter((fixture) => {
    const matchesSearch =
      fixture.homeTeam
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      fixture.awayTeam
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      status === "" || fixture.status === status;

    const matchesVenue =
      venue === "" || fixture.pitch === venue;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesVenue
    );
  });

  return (
    <div className="space-y-8">
      <PageHeader
        title="Fixtures"
        description="Manage all fixtures for this competition."
        action={
          <Link
            href={`/competitions/${competitionId}/fixtures/new`}
          >
            <Button>
              <Plus size={18} className="mr-2" />
              New Fixture
            </Button>
          </Link>
        }
      />

      <FixtureStats
        scheduled={
          fixtures.filter(
            (f) => f.status === "Scheduled"
          ).length
        }
        live={
          fixtures.filter(
            (f) => f.status === "Live"
          ).length
        }
        finished={
          fixtures.filter(
            (f) => f.status === "Finished"
          ).length
        }
        upcoming={
          fixtures.filter(
            (f) => f.status === "Scheduled"
          ).length
        }
      />

      <FixtureFilters
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
        venue={venue}
        onVenueChange={setVenue}
      />

      <FixtureTable
        competitionId={competitionId}
        fixtures={filteredFixtures}
      />
    </div>
  );
}