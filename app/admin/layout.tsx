export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2>Admin Panel</h2>
      {children}
    </section>
  );
}
