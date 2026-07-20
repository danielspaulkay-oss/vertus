"use client";

import { Save, Upload } from "lucide-react";

export default function TeamForm() {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Register New Team
          </h1>

          <p className="text-slate-500 mt-2">
            Complete the information below to register a team.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-white font-semibold hover:bg-blue-700 transition">
          <Save size={18} />
          Save Team
        </button>

      </div>

      {/* Form */}

      <form className="space-y-8">

        {/* Team Information */}

        <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">

          <h2 className="text-xl font-bold mb-6">
            Team Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <label className="block mb-2 font-medium">
                Team Name
              </label>

              <input
                type="text"
                placeholder="Limpopo U18 Boys"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Competition
              </label>

              <select className="w-full rounded-xl border border-slate-300 px-4 py-3">

                <option>SA Schools Hockey IPT</option>

                <option>Premier League</option>

                <option>Indoor Championship</option>

              </select>

            </div>

            <div>
              <label className="block mb-2 font-medium">
                Province
              </label>

              <input
                type="text"
                placeholder="Limpopo"
                className="w-full rounded-xl border border-slate-300 px-4 py-3"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Pool
              </label>

              <select className="w-full rounded-xl border border-slate-300 px-4 py-3">

                <option>Pool A</option>

                <option>Pool B</option>

                <option>Pool C</option>

              </select>

            </div>

          </div>

        </div>

        {/* Management */}

        <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">

          <h2 className="text-xl font-bold mb-6">
            Team Management
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>

              <label className="block mb-2 font-medium">
                Head Coach
              </label>

              <input
                type="text"
                placeholder="Coach Name"
                className="w-full rounded-xl border border-slate-300 px-4 py-3"
              />

            </div>

            <div>

              <label className="block mb-2 font-medium">
                Team Manager
              </label>

              <input
                type="text"
                placeholder="Manager Name"
                className="w-full rounded-xl border border-slate-300 px-4 py-3"
              />

            </div>

            <div>

              <label className="block mb-2 font-medium">
                Coach Email
              </label>

              <input
                type="email"
                placeholder="coach@email.com"
                className="w-full rounded-xl border border-slate-300 px-4 py-3"
              />

            </div>

            <div>

              <label className="block mb-2 font-medium">
                Coach Phone
              </label>

              <input
                type="text"
                placeholder="+27..."
                className="w-full rounded-xl border border-slate-300 px-4 py-3"
              />

            </div>

          </div>

        </div>

        {/* Branding */}

        <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">

          <h2 className="text-xl font-bold mb-6">
            Team Branding
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>

              <label className="block mb-2 font-medium">
                Primary Colour
              </label>

              <input
                type="color"
                className="w-full h-12 rounded-xl border border-slate-300"
              />

            </div>

            <div>

              <label className="block mb-2 font-medium">
                Secondary Colour
              </label>

              <input
                type="color"
                className="w-full h-12 rounded-xl border border-slate-300"
              />

            </div>

          </div>

          <div className="mt-8">

            <label className="block mb-2 font-medium">
              Team Logo
            </label>

            <button
              type="button"
              className="flex items-center gap-3 border-2 border-dashed border-slate-300 rounded-2xl p-8 w-full justify-center hover:border-blue-500 transition"
            >
              <Upload size={22} />

              Upload Team Logo

            </button>

          </div>

        </div>

      </form>

    </div>
  );
}