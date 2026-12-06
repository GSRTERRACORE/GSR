import Link from "next/link";
export default function NotFound() {
  return (
    <section className="container-page py-32 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 text-4xl font-bold text-forest-800">This page could not be found</h1>
      <p className="mt-4 text-ink-soft">The page you are looking for may have moved.</p>
      <Link href="/" className="btn btn-forest mt-8">Back to Home</Link>
    </section>
  );
}
