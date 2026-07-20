"use client";

import { useState } from "react";
import {
  User,
  BarChart3,
  CalendarDays,
  Trophy,
 Shield,
  HeartPulse,
  FileText,
} from "lucide-react";

type Props = {
  overview: React.ReactNode;
  statistics: React.ReactNode;
  matches: React.ReactNode;
  goals: React.ReactNode;
  cards: React.ReactNode;
  medical: React.ReactNode;
  documents: React.ReactNode;
};

export default function PlayerTabs({
  overview,
  statistics,
  matches,
  goals,
  cards,
  medical,
  documents,
}: Props) {
  const tabs = [
    {
      id: "overview",
      label: "Overview",
      icon: <User size={18} />,
    },
    {
      id: "statistics",
      label: "Statistics",
      icon: <BarChart3 size={18} />,
    },
    {
      id: "matches",
      label: "Matches",
      icon: <CalendarDays size={18} />,
    },
    {
      id: "goals",
      label: "Goals",
      icon: <Trophy size={18} />,
    },
    {
      id: "cards",
      label: "Cards",
      icon: <Shield size={18} />,
    },
    {
      id: "medical",
      label: "Medical",
      icon: <HeartPulse size={18} />,
    },
    {
      id: "documents",
      label: "Documents",
      icon: <FileText size={18} />,
    },
  ];

  const [activeTab, setActiveTab] = useState("overview");

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return overview;

      case "statistics":
        return statistics;

      case "matches":
        return matches;

      case "goals":
        return goals;

      case "cards":
        return cards;

      case "medical":
        return medical;

      case "documents":
        return documents;

      default:
        return overview;
    }
  };

  return (
    <div className="rounded-3xl bg-white shadow-lg">

      <div className="flex flex-wrap border-b">

        {tabs.map((tab) => (

          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-5 text-sm font-semibold transition

            ${
              activeTab === tab.id
                ? "border-b-4 border-blue-600 text-blue-600"
                : "text-slate-500 hover:bg-slate-50"
            }
            `}
          >
            {tab.icon}

            {tab.label}

          </button>

        ))}

      </div>

      <div className="p-8">

        {renderContent()}

      </div>

    </div>
  );
}