import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Welcome to Country Explorer</h1>
      <h2>Go to each role </h2>
      <Link href="/admin">Admin</Link>
      <br />
      <Link href="/user">User</Link>
    </main>
  );
}
