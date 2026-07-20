"use client";

import {
  LayoutDashboard,
  Users,
  BarChart3,
  Clock3,
  Shield,
  FileText,
  Image,
} from "lucide-react";

export type MatchTab =
  | "overview"
  | "lineups"
  | "statistics"
  | "timeline"
  | "officials"
  | "report"
  | "gallery";

type Props = {
  activeTab: MatchTab;
  onChange: (tab: MatchTab) => void;
};

const tabs = [
  {
    id: "overview",
    label: "Overview",
    icon: LayoutDashboard,
  },
  {
    id: "lineups",
    label: "Line-ups",
    icon: Users,
  },
  {
    id: "statistics",
    label: "Statistics",
    icon: BarChart3,
  },
  {
    id: "timeline",
    label: "Timeline",
    icon: Clock3,
  },
  {
    id: "officials",
    label: "Officials",
    icon: Shield,
  },
  {
    id: "report",
    label: "Report",
    icon: FileText,
  },
  {
    id: "gallery",
    label: "Gallery",
    icon: Image,
  },
] as const;

export default function MatchTabs({
  activeTab,
  onChange,
}: Props) {
  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-lg">

      <div className="flex min-w-max">

        {tabs.map((tab) => {
          const Icon = tab.icon;

          const active = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`flex items-center gap-3 border-b-4 px-8 py-5 transition-all ${
                active
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              }`}
            >
              <Icon size={20} />

              <span className="font-semibold whitespace-nowrap">
                {tab.label}
              </span>
            </button>
          );
        })}

      </div>

    </div>
  );
}