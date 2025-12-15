export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <main className="pt-16">
        {children}
      </main>
    </div>
  );
}
