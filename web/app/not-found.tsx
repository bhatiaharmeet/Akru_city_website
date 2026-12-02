import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-ivory px-6 text-center">
      <div>
        <p className="font-serif text-6xl text-green">404</p>
        <h1 className="mt-4 font-serif text-4xl text-green">This page is not part of Akru City.</h1>
        <Link href="/" className="btn btn-gold mt-8">Back to the homepage</Link>
      </div>
    </main>
  );
}
