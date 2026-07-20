"use client";

import { Search, CalendarDays, Filter } from "lucide-react";

type Props = {
  search: string;
  onSearchChange: (value: string) => void;

  status: string;
  onStatusChange: (value: string) => void;

  venue: string;
  onVenueChange: (value: string) => void;
};

export default function FixtureFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
  venue,
  onVenueChange,
}: Props) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg">

      <div className="grid gap-4 lg:grid-cols-4">

        {/* Search */}

        <div className="relative">

          <Search
            className="absolute left-4 top-3.5 text-slate-400"
            size={18}
          />

          <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search fixtures..."
            className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 focus:border-blue-500 focus:outline-none"
          />

        </div>

        {/* Status */}

        <div className="relative">

          <Filter
            className="absolute left-4 top-3.5 text-slate-400"
            size={18}
          />

          <select
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
            className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 focus:border-blue-500 focus:outline-none"
          >
            <option value="">All Statuses</option>
            <option>Scheduled</option>
            <option>Live</option>
            <option>Finished</option>
            <option>Postponed</option>
            <option>Cancelled</option>
          </select>

        </div>

        {/* Venue */}

        <div>

          <select
            value={venue}
            onChange={(e) => onVenueChange(e.target.value)}
            className="w-full rounded-xl border border-slate-300 py-3 px-4 focus:border-blue-500 focus:outline-none"
          >
            <option value="">All Venues</option>
            <option>Turf A</option>
            <option>Turf B</option>
            <option>Main Field</option>
          </select>

        </div>

        {/* Date */}

        <div className="relative">

          <CalendarDays
            className="absolute left-4 top-3.5 text-slate-400"
            size={18}
          />

          <input
            type="date"
            className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 focus:border-blue-500 focus:outline-none"
          />

        </div>

      </div>

    </div>
  );
}