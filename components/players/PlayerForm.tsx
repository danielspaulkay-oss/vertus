"use client";

import { Save, Upload } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";

export default function PlayerForm() {
  return (
    <div className="space-y-8">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Register New Player
          </h1>

          <p className="mt-2 text-slate-500">
            Complete all required player information.
          </p>
        </div>

        <Button>
          <Save size={18} className="mr-2" />
          Save Player
        </Button>
      </div>

      <form className="space-y-8">

        {/* Personal Information */}

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
          <h2 className="mb-6 text-2xl font-bold text-slate-800">
            Personal Information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <Input
              label="First Name"
              placeholder="John"
              required
            />

            <Input
              label="Last Name"
              placeholder="Smith"
              required
            />

            <Input
              label="Date of Birth"
              type="date"
              required
            />

            <Select
              label="Gender"
              required
              options={[
                { value: "Male", label: "Male" },
                { value: "Female", label: "Female" },
              ]}
            />

          </div>
        </div>

        {/* Hockey Information */}

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
          <h2 className="mb-6 text-2xl font-bold text-slate-800">
            Hockey Information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <Select
              label="Team"
              required
              options={[
                {
                  value: "limpopo",
                  label: "Limpopo Boys",
                },
                {
                  value: "western-cape",
                  label: "Western Cape Boys",
                },
                {
                  value: "gauteng",
                  label: "Gauteng North",
                },
              ]}
            />

            <Select
              label="Position"
              required
              options={[
                {
                  value: "Goalkeeper",
                  label: "Goalkeeper",
                },
                {
                  value: "Defender",
                  label: "Defender",
                },
                {
                  value: "Midfielder",
                  label: "Midfielder",
                },
                {
                  value: "Forward",
                  label: "Forward",
                },
              ]}
            />

            <Input
              label="Shirt Number"
              type="number"
              placeholder="10"
            />

            <Input
              label="School / Club"
              placeholder="Louis Trichardt High School"
            />

          </div>
        </div>

        {/* Contact Information */}

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
          <h2 className="mb-6 text-2xl font-bold text-slate-800">
            Contact Information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <Input
              label="Phone Number"
              placeholder="+27..."
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="player@email.com"
            />

            <Input
              label="Emergency Contact"
              placeholder="Parent / Guardian"
            />

            <Input
              label="Emergency Phone"
              placeholder="+27..."
            />

          </div>
        </div>

        {/* Medical Information */}

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">

          <h2 className="mb-6 text-2xl font-bold text-slate-800">
            Medical Information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <Input
              label="Medical Conditions"
              placeholder="Asthma, Diabetes..."
            />

            <Input
              label="Allergies"
              placeholder="None"
            />

          </div>

        </div>

        {/* Photo Upload */}

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">

          <h2 className="mb-6 text-2xl font-bold text-slate-800">
            Player Photo
          </h2>

          <label className="flex h-56 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 hover:border-blue-600">

            <Upload
              size={40}
              className="mb-4 text-slate-500"
            />

            <p className="font-semibold text-slate-700">
              Upload Player Photograph
            </p>

            <p className="mt-2 text-sm text-slate-500">
              PNG, JPG or JPEG
            </p>

            <input
              type="file"
              className="hidden"
            />

          </label>

        </div>

        {/* Buttons */}

        <div className="flex justify-end gap-4">

          <Button variant="outline">
            Cancel
          </Button>

          <Button>
            <Save size={18} className="mr-2" />
            Register Player
          </Button>

        </div>

      </form>
    </div>
  );
}