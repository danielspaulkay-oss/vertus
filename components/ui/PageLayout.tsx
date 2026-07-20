type Props = {
  children: React.ReactNode;
};

export default function PageLayout({
  children,
}: Props) {
  return (
    <div className="space-y-8 p-8">
      {children}
    </div>
  );
}