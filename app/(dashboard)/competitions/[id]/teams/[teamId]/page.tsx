import Link from "next/link";
import {
  ArrowLeft,
  Users,
  UserPlus,
  CalendarDays,
  Trophy,
  FileText,
  Shield,
  BarChart3,
  Printer,
} from "lucide-react";

import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";

export default function TeamWorkspace() {
  return (
    <div className="space-y-8">

      <Link
        href="../"
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700"
      >
        <ArrowLeft size={18} />
        Back to Teams
      </Link>

      <PageHeader
        title="Limpopo Boys"
        description="Louis Trichardt High School • Pool A • Active"
        action={
          <Button>
            Edit Team
          </Button>
        }
      />

      {/* Statistics */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <Users className="text-blue-600 mb-3" />
          <p className="text-slate-500">Players</p>
          <h2 className="text-4xl font-bold">18</h2>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <Shield className="text-green-600 mb-3" />
          <p className="text-slate-500">Staff</p>
          <h2 className="text-4xl font-bold">4</h2>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <CalendarDays className="text-orange-600 mb-3" />
          <p className="text-slate-500">Fixtures</p>
          <h2 className="text-4xl font-bold">7</h2>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <Trophy className="text-yellow-500 mb-3" />
          <p className="text-slate-500">Wins</p>
          <h2 className="text-4xl font-bold">5</h2>
        </div>

      </div>

      {/* Navigation */}

      <div className="bg-white rounded-2xl shadow-lg p-3 flex flex-wrap gap-3">

        <Button>Overview</Button>

        <Button variant="outline">Players</Button>

        <Button variant="outline">Staff</Button>

        <Button variant="outline">Fixtures</Button>

        <Button variant="outline">Results</Button>

        <Button variant="outline">Statistics</Button>

        <Button variant="outline">Documents</Button>

      </div>

      {/* Main Grid */}

      <div className="grid lg:grid-cols-3 gap-8">

        {/* Team Information */}

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <h2 className="text-xl font-bold mb-5">
            Team Information
          </h2>

          <div className="space-y-4">

            <div>
              <p className="text-slate-500 text-sm">Province</p>
              <p className="font-semibold">Limpopo</p>
            </div>

            <div>
              <p className="text-slate-500 text-sm">Pool</p>
              <p className="font-semibold">A</p>
            </div>

            <div>
              <p className="text-slate-500 text-sm">Coach</p>
              <p className="font-semibold">John Smith</p>
            </div>

            <div>
              <p className="text-slate-500 text-sm">Manager</p>
              <p className="font-semibold">Paul Daniels</p>
            </div>

          </div>

        </div>

        {/* Next Match */}

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <h2 className="text-xl font-bold mb-5">
            Next Match
          </h2>

          <h3 className="text-2xl font-bold">
            Limpopo vs Western Cape
          </h3>

          <p className="mt-4 text-slate-500">
            Astro 1
          </p>

          <p className="text-slate-500">
            14:00
          </p>

        </div>

        {/* Quick Actions */}

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <h2 className="text-xl font-bold mb-5">
            Quick Actions
          </h2>

          <div className="space-y-3">

            <Button fullWidth>
              <UserPlus className="mr-2" size={18} />
              Add Player
            </Button>

            <Button variant="secondary" fullWidth>
              <Shield className="mr-2" size={18} />
              Add Staff
            </Button>

            <Button variant="outline" fullWidth>
              <Printer className="mr-2" size={18} />
              Team Sheet
            </Button>

            <Button variant="outline" fullWidth>
              <FileText className="mr-2" size={18} />
              Documents
            </Button>

            <Button variant="outline" fullWidth>
              <BarChart3 className="mr-2" size={18} />
              Statistics
            </Button>

          </div>

        </div>

      </div>

    </div>
  );
}