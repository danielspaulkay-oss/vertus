import PageHeader from "@/components/ui/PageHeader";
import TeamForm from "@/components/teams/TeamForm";

export default function RegisterTeamPage() {
  return (
    <div className="space-y-8">

      <PageHeader
        title="Register Team"
        description="Create a new team for this competition."
      />

      <TeamForm />

    </div>
  );
}