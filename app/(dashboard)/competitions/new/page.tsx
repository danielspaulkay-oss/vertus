"use client";

import { useState } from "react";
import Link from "next/link";

export default function NewCompetitionPage() {
  const [form, setForm] = useState({
    name: "",
    sport: "Field Hockey",
    type: "Tournament",
    organization: "Limpopo Hockey",
    season: "2026",
    venue: "",
    startDate: "",
    endDate: "",
    teams: "",
    ageGroup: "",
    gender: "",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    console.log(form);

    alert("Competition created successfully!");

    // Later this will save to PostgreSQL
  }

  return (
    <div className="max-w-5xl mx-auto">

      <div className="flex items-center justify-between mb-10">

        <div>

          <h1 className="text-4xl font-bold">
            Create Competition
          </h1>

          <p className="text-slate-500 mt-2">
            Enter the details for your new competition.
          </p>

        </div>

        <Link
          href="/competitions"
          className="px-5 py-3 rounded-xl border"
        >
          Cancel
        </Link>

      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl shadow-lg p-10 space-y-8"
      >

        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <label className="font-semibold">
              Competition Name
            </label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            />

          </div>

          <div>

            <label className="font-semibold">
              Sport
            </label>

            <select
              name="sport"
              value={form.sport}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            >
              <option>Field Hockey</option>
              <option>Football</option>
              <option>Netball</option>
              <option>Rugby</option>
              <option>Basketball</option>
            </select>

          </div>

          <div>

            <label className="font-semibold">
              Competition Type
            </label>

            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            >
              <option>Tournament</option>
              <option>League</option>
              <option>Festival</option>
              <option>Knockout</option>
              <option>Pool & Playoffs</option>
            </select>

          </div>

          <div>

            <label className="font-semibold">
              Organization
            </label>

            <input
              name="organization"
              value={form.organization}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            />

          </div>

          <div>

            <label className="font-semibold">
              Season
            </label>

            <input
              name="season"
              value={form.season}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            />

          </div>

          <div>

            <label className="font-semibold">
              Venue
            </label>

            <input
              name="venue"
              value={form.venue}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            />

          </div>

          <div>

            <label className="font-semibold">
              Start Date
            </label>

            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            />

          </div>

          <div>

            <label className="font-semibold">
              End Date
            </label>

            <input
              type="date"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            />

          </div>

          <div>

            <label className="font-semibold">
              Number of Teams
            </label>

            <input
              type="number"
              name="teams"
              value={form.teams}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            />

          </div>

          <div>

            <label className="font-semibold">
              Age Group
            </label>

            <input
              name="ageGroup"
              value={form.ageGroup}
              onChange={handleChange}
              placeholder="U14, U16, Senior..."
              className="mt-2 w-full rounded-xl border p-3"
            />

          </div>

          <div>

            <label className="font-semibold">
              Gender
            </label>

            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            >
              <option value="">Select</option>
              <option>Boys</option>
              <option>Girls</option>
              <option>Men</option>
              <option>Women</option>
              <option>Mixed</option>
            </select>

          </div>

        </div>

        <div className="pt-6 border-t flex justify-end gap-4">

          <Link
            href="/competitions"
            className="px-6 py-3 rounded-xl border"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
          >
            Create Competition
          </button>

        </div>

      </form>

    </div>
  );
}