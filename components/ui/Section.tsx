type SectionProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
};

export default function Section({
  title,
  description,
  children,
}: SectionProps) {
  return (
    <section className="space-y-6">

      <div>

        <h2 className="text-2xl font-bold text-slate-800">
          {title}
        </h2>

        {description && (
          <p className="mt-2 text-slate-500">
            {description}
          </p>
        )}

      </div>

      {children}

    </section>
  );
}