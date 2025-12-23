export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <main className="px-4-5">
        {children}
      </main>
    </section>
  );
}
