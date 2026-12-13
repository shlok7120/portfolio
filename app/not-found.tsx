import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page py-24">
      <h1 className="font-display text-5xl">Page not found</h1>
      <p className="mt-6">
        <Link href="/" className="link">
          Back to the start
        </Link>
      </p>
    </main>
  );
}
