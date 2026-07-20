import {
  User,
  School,
  Shirt,
  MapPin,
  Calendar,
  Flag,
  Phone,
  Mail,
} from "lucide-react";

type PlayerOverviewProps = {
  firstName: string;
  lastName: string;
  gender: string;
  dob: string;
  school: string;
  province: string;
  team: string;
  position: string;
  shirt: number;
  phone?: string;
  email?: string;
};

export default function PlayerOverview({
  firstName,
  lastName,
  gender,
  dob,
  school,
  province,
  team,
  position,
  shirt,
  phone,
  email,
}: PlayerOverviewProps) {
  return (
    <div className="rounded-3xl bg-white shadow-lg p-8">

      <h2 className="text-2xl font-bold text-slate-800 mb-8">
        Player Overview
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <OverviewItem
          icon={<User size={20} />}
          label="First Name"
          value={firstName}
        />

        <OverviewItem
          icon={<User size={20} />}
          label="Surname"
          value={lastName}
        />

        <OverviewItem
          icon={<Calendar size={20} />}
          label="Date of Birth"
          value={dob}
        />

        <OverviewItem
          icon={<Flag size={20} />}
          label="Gender"
          value={gender}
        />

        <OverviewItem
          icon={<School size={20} />}
          label="School / Club"
          value={school}
        />

        <OverviewItem
          icon={<MapPin size={20} />}
          label="Province"
          value={province}
        />

        <OverviewItem
          icon={<Shirt size={20} />}
          label="Team"
          value={team}
        />

        <OverviewItem
          icon={<Shirt size={20} />}
          label="Position"
          value={position}
        />

        <OverviewItem
          icon={<Shirt size={20} />}
          label="Shirt Number"
          value={`#${shirt}`}
        />

        <OverviewItem
          icon={<Phone size={20} />}
          label="Phone"
          value={phone || "-"}
        />

        <OverviewItem
          icon={<Mail size={20} />}
          label="Email"
          value={email || "-"}
        />

      </div>
    </div>
  );
}

function OverviewItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-slate-200 p-5 hover:bg-slate-50 transition">

      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
        {icon}
      </div>

      <div>

        <p className="text-sm text-slate-500">
          {label}
        </p>

        <p className="mt-1 text-lg font-semibold text-slate-800">
          {value}
        </p>

      </div>

    </div>
  );
}