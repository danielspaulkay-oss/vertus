import Image from "next/image";
import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-8">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2">

        {/* LEFT PANEL */}

        <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white p-12 flex flex-col justify-between">

          <div>

            {/* Vertus Logo */}

            <Image
              src="/branding/vertus-logo.png"
              alt="Vertus Logo"
              width={220}
              height={90}
              priority
              className="mb-8"
            />

            <h2 className="text-2xl font-bold">
              Compete • Manage • Elevate
            </h2>

            <p className="mt-4 text-blue-100 text-lg leading-7">
              Professional Sports Competition Platform
            </p>

            <p className="mt-8 text-blue-100 leading-8">
              Manage competitions.
              <br />
              Live Scoring.
              <br />
              Statistics.
              <br />
              AI Assisted Management.
            </p>

          </div>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <span className="text-xl">🏆</span>
              <span>Competition Management</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xl">📊</span>
              <span>Live Statistics</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xl">🤖</span>
              <span>Artificial Intelligence</span>
            </div>

            <p className="pt-8 text-sm text-blue-200">
              Version 0.1.0
            </p>

          </div>

        </div>

        {/* RIGHT PANEL */}

        <div className="p-16 flex flex-col justify-center">

          <h2 className="text-5xl font-bold text-slate-800">
            Welcome Back
          </h2>

          <p className="mt-3 text-slate-500">
            Sign in to continue to Vertus.
          </p>

          <div className="mt-10 space-y-6">

            <input
              type="email"
              placeholder="Email Address"
              className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:ring-2 focus:ring-blue-600"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:ring-2 focus:ring-blue-600"
            />

            <Link
              href="/select-organization"
              className="block w-full rounded-xl bg-blue-700 py-4 text-center font-semibold text-white transition hover:bg-blue-800"
            >
              Sign In
            </Link>

            <button className="w-full rounded-xl border border-slate-300 py-4 transition hover:bg-slate-100">
              Contact Administrator
            </button>

          </div>

        </div>

      </div>
    </main>
  );
}