import Image from "next/image";
import Link from "next/link";

const organizations = [
  {
    id: 1,
    name: "Limpopo Hockey",
    role: "Administrator",
    logo: "/organizations/limpopo-hockey.png",
    color: "bg-green-100 text-green-700",
  },
  {
    id: 2,
    name: "SA Schools Hockey",
    role: "Technical Official",
    logo: "/organizations/sa-schools-hockey.png",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 3,
    name: "Makhado Lions Hockey Academy",
    role: "Coach",
    logo: "/organizations/makhado-lions.png",
    color: "bg-orange-100 text-orange-700",
  },
];

export default function OrganizationSelectionPage() {
  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-8">
      <div className="w-full max-w-7xl">

        {/* Header */}

        <div className="mb-12">

          <h1 className="text-4xl font-bold text-slate-800">
            Select Organization
          </h1>

          <p className="mt-2 text-slate-500 text-lg">
            Choose the organization you want to access.
          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {organizations.map((org) => (

            <Link
              key={org.id}
              href="/select-season"
              className="group bg-white rounded-3xl border border-slate-200 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-8"
            >

              {/* Logo */}

              <div className="flex justify-center">

                <Image
                  src={org.logo}
                  alt={org.name}
                  width={110}
                  height={110}
                  className="object-contain h-28 w-auto transition-transform duration-300 group-hover:scale-105"
                  priority
                />

              </div>

              {/* Name */}

              <h2 className="mt-6 text-2xl font-bold text-center text-slate-800">
                {org.name}
              </h2>

              {/* Role */}

              <div className="flex justify-center">

                <span
                  className={`mt-5 inline-flex rounded-full px-5 py-2 text-sm font-semibold ${org.color}`}
                >
                  {org.role}
                </span>

              </div>

              {/* Divider */}

              <div className="my-8 border-t border-slate-200"></div>

              {/* Footer */}

              <div className="flex justify-between items-end">

                <div>

                  <p className="text-sm text-slate-500">
                    Last accessed
                  </p>

                  <p className="font-medium text-slate-700">
                    9 July 2026 • 22:15
                  </p>

                </div>

                <div className="h-12 w-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl group-hover:bg-blue-700 transition">
                  →
                </div>

              </div>

            </Link>

          ))}

        </div>

      </div>
    </main>
  );
}