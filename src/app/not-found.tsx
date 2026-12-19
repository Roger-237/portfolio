import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-xl justify-items-center gap-4 px-5 py-32 text-center">
      <p className="font-display text-6xl text-brand">404</p>
      <p className="text-lg">Cette page n’existe pas.</p>
      <Link href="/" className="rounded-full bg-ink px-6 py-3 font-semibold text-white hover:bg-brand">
        Retour au portfolio
      </Link>
    </div>
  );
}
