import Link from "next/link";
import { Plus } from "lucide-react";

import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import TeamTable from "@/components/teams/TeamTable";

const teams = [
  {
    id: "1",
    name: "Limpopo Boys",
    province: "Limpopo",
    pool: "A",
    players: 18,
    coaches: 3,
    status: "Active" as const,
  },
  {
    id: "2",
    name: "Western Cape Boys",
    province: "Western Cape",
    pool: "A",
    players: 18,
    coaches: 2,
    status: "Active" as const,
  },
  {
    id: "3",
    name: "Gauteng North",
    province: "Gauteng",
    pool: "B",
    players: 18,
    coaches: 2,
    status: "Pending" as const,
  },
];

export default function TeamsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Teams"
        description="Manage all participating teams for this competition."
        action={
          <Link href="./teams/new">
            <Button>
              <Plus size={18} className="mr-2" />
              Register Team
            </Button>
          </Link>
        }
      />

      <TeamTable teams={teams} />
    </div>
  );
}