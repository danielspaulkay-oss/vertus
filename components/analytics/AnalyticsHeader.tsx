type AnalyticsHeaderProps = {
  title: string;
  description: string;
};

export default function AnalyticsHeader({
  title,
  description,
}: AnalyticsHeaderProps) {
  return (
    <div className="mb-8">

      <h2 className="text-3xl font-bold text-slate-800">
        {title}
      </h2>

      <p className="mt-2 text-slate-500">
        {description}
      </p>

    </div>
  );
}