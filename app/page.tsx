import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Welcome to my Country Explorer</h1>
      <Link href="/admin">Admin</Link>
      <br />
      <Link href="/user">User</Link>
    </main>
  );
}
