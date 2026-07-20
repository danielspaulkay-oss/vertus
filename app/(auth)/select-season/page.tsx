import Link from "next/link";

const seasons = [2025, 2026, 2027, 2028];

export default function SeasonSelectionPage() {
  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-8">

      <div className="bg-white rounded-3xl shadow-xl w-full max-w-xl p-10">

        <h1 className="text-4xl font-bold text-slate-800">
          Select Season
        </h1>

        <p className="text-slate-500 mt-2">
          Choose the season you want to work in.
        </p>

        <div className="space-y-4 mt-10">

          {seasons.map((season) => (

            <Link
              key={season}
              href="/dashboard"
              className="block border rounded-xl p-5 hover:bg-blue-50 hover:border-blue-600 transition"
            >
              <div className="font-semibold text-lg">
                {season}
              </div>

              <div className="text-sm text-slate-500">
                1 Jan {season} - 31 Dec {season}
              </div>

            </Link>

          ))}

        </div>

      </div>

    </main>
  );
}