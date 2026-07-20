import { HeartPulse } from "lucide-react";

type PlayerMedicalProps = {
  medicalConditions: string;
  allergies: string;
  bloodGroup: string;
  medicalAid: string;
  emergencyContact: string;
  emergencyNumber: string;
};

export default function PlayerMedical({
  medicalConditions,
  allergies,
  bloodGroup,
  medicalAid,
  emergencyContact,
  emergencyNumber,
}: PlayerMedicalProps) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-lg">

      <div className="mb-6 flex items-center gap-3">

        <HeartPulse
          className="text-red-500"
          size={30}
        />

        <h2 className="text-2xl font-bold text-slate-800">
          Medical Information
        </h2>

      </div>

      <MedicalRow
        label="Medical Conditions"
        value={medicalConditions}
      />

      <MedicalRow
        label="Allergies"
        value={allergies}
      />

      <MedicalRow
        label="Blood Group"
        value={bloodGroup}
      />

      <MedicalRow
        label="Medical Aid"
        value={medicalAid}
      />

      <MedicalRow
        label="Emergency Contact"
        value={emergencyContact}
      />

      <MedicalRow
        label="Emergency Number"
        value={emergencyNumber}
      />

    </div>
  );
}

function MedicalRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between border-b py-4 last:border-none">

      <span className="font-medium text-slate-500">
        {label}
      </span>

      <span className="font-semibold text-slate-800">
        {value}
      </span>

    </div>
  );
}