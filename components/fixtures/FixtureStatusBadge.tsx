type FixtureStatus =
  | "Scheduled"
  | "Live"
  | "Finished"
  | "Postponed"
  | "Cancelled";

type Props = {
  status: FixtureStatus;
};

const statusStyles: Record<FixtureStatus, string> = {
  Scheduled: "bg-blue-100 text-blue-700",
  Live: "bg-green-100 text-green-700 animate-pulse",
  Finished: "bg-slate-100 text-slate-700",
  Postponed: "bg-amber-100 text-amber-700",
  Cancelled: "bg-red-100 text-red-700",
};

export default function FixtureStatusBadge({
  status,
}: Props) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}