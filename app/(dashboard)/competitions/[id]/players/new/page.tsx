import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import PlayerForm from "@/components/players/PlayerForm";

export default function NewPlayerPage() {
  return (
    <div className="space-y-8">

      {/* Back Button */}

      <Link href="../">
        <Button variant="outline">
          <ArrowLeft size={18} className="mr-2" />
          Back to Players
        </Button>
      </Link>

      {/* Page Header */}

      <PageHeader
        title="Register Player"
        description="Create a new player profile for this competition."
      />

      {/* Player Registration Form */}

      <PlayerForm />

    </div>
  );
}