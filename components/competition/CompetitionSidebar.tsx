"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UserSquare2,
  CalendarDays,
  Shield,
  Trophy,
  BarChart3,
  MapPin,
  ClipboardList,
  Settings,
} from "lucide-react";

type Props = {
  competitionId: string;
};

const menu = [
  {
    name: "Dashboard",
    href: "",
    icon: LayoutDashboard,
  },
  {
    name: "Teams",
    href: "teams",
    icon: Users,
  },
  {
    name: "Players",
    href: "players",
    icon: UserSquare2,
  },
  {
    name: "Fixtures",
    href: "fixtures",
    icon: CalendarDays,
  },
  {
    name: "Officials",
    href: "officials",
    icon: Shield,
  },
  {
    name: "Results",
    href: "results",
    icon: Trophy,
  },
  {
    name: "Standings",
    href: "standings",
    icon: BarChart3,
  },
  {
    name: "Venues",
    href: "venues",
    icon: MapPin,
  },
  {
    name: "Reports",
    href: "reports",
    icon: ClipboardList,
  },
  {
    name: "Settings",
    href: "settings",
    icon: Settings,
  },
];

export default function CompetitionSidebar({
  competitionId,
}: Props) {
  const pathname = usePathname();

  return (
    <aside className="w-72 rounded-3xl border border-slate-200 bg-white shadow-lg p-6">

      <h2 className="mb-6 text-xl font-bold text-slate-800">
        Competition
      </h2>

      <nav className="space-y-2">
        {menu.map((item) => {
          const href =
            item.href === ""
              ? `/competitions/${competitionId}`
              : `/competitions/${competitionId}/${item.href}`;

          const active = pathname === href;

          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                active
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}