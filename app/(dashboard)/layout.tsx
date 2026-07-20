import Link from "next/link";
import {
  LayoutDashboard,
  Trophy,
  CalendarDays,
  Users,
  UserRound,
  ClipboardCheck,
  MapPin,
  BarChart3,
  Settings,
  Bell,
  Search,
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-100">

      {/* Sidebar */}

      <aside className="w-72 bg-gradient-to-b from-slate-950 to-slate-900 text-white flex flex-col shadow-2xl">

        {/* Logo */}

        <div className="px-8 py-8 border-b border-slate-800">

          <h1 className="text-4xl font-black tracking-wide text-blue-400">
            VERTUS
          </h1>

          <p className="text-slate-400 text-sm mt-2">
            Professional Sports Platform
          </p>

        </div>

        {/* Menu */}

        <nav className="flex-1 px-5 py-8">

          <p className="text-xs uppercase text-slate-500 mb-4 tracking-widest">
            Main Menu
          </p>

          <div className="space-y-2">

            <SidebarLink
              href="/dashboard"
              icon={<LayoutDashboard size={20} />}
              text="Dashboard"
            />

            <SidebarLink
              href="/competitions"
              icon={<Trophy size={20} />}
              text="Competitions"
            />

            <SidebarLink
              href="/fixtures"
              icon={<CalendarDays size={20} />}
              text="Fixtures"
            />

            <SidebarLink
              href="/teams"
              icon={<Users size={20} />}
              text="Teams"
            />

            <SidebarLink
              href="/players"
              icon={<UserRound size={20} />}
              text="Players"
            />

            <SidebarLink
              href="/officials"
              icon={<ClipboardCheck size={20} />}
              text="Officials"
            />

            <SidebarLink
              href="/venues"
              icon={<MapPin size={20} />}
              text="Venues"
            />

            <SidebarLink
              href="/reports"
              icon={<BarChart3 size={20} />}
              text="Reports"
            />

            <SidebarLink
              href="/settings"
              icon={<Settings size={20} />}
              text="Settings"
            />

          </div>

        </nav>

        {/* Bottom */}

        <div className="border-t border-slate-800 p-6">

          <p className="font-semibold">
            Limpopo Hockey
          </p>

          <p className="text-slate-400 text-sm">
            Season 2026
          </p>

          <div className="mt-5 rounded-xl bg-blue-600 px-4 py-3">

            <p className="font-semibold">
              Paul Daniels
            </p>

            <p className="text-sm text-blue-100">
              Administrator
            </p>

          </div>

        </div>

      </aside>

      {/* Main */}

      <div className="flex-1 flex flex-col">

        {/* Top Bar */}

        <header className="bg-white h-20 border-b border-slate-200 flex items-center justify-between px-8">

          <div className="relative w-[420px]">

            <Search
              className="absolute left-4 top-3.5 text-slate-400"
              size={18}
            />

            <input
              placeholder="Search competitions, teams, players..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-11 pr-4 py-3 outline-none focus:border-blue-500"
            />

          </div>

          <div className="flex items-center gap-6">

            <button className="relative rounded-xl border border-slate-200 bg-white p-3 hover:bg-slate-100">

              <Bell size={20} />

              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>

            </button>

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-lg">
                P
              </div>

              <div>

                <p className="font-semibold">
                  Paul Daniels
                </p>

                <p className="text-sm text-slate-500">
                  Administrator
                </p>

              </div>

            </div>

          </div>

        </header>

        {/* Content */}

        <main className="flex-1 p-8 overflow-auto">

          {children}

        </main>

      </div>

    </div>
  );
}

function SidebarLink({
  href,
  icon,
  text,
}: {
  href: string;
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-300 transition hover:bg-blue-600 hover:text-white"
    >
      {icon}
      <span>{text}</span>
    </Link>
  );
}