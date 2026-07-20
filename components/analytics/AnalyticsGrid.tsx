type Props = {
  children: React.ReactNode;
};

export default function AnalyticsGrid({
  children,
}: Props) {
  return (
    <div className="space-y-8">

      {children}

    </div>
  );
}