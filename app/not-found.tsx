import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-24 text-center">
      <div>
        <div className="eyebrow">404</div>
        <h1 className="mt-3 text-3xl">This page isn&apos;t on the map</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ivory-dim">
          The property or page you were looking for may have been sold, moved or renamed. Browse
          current listings or send us your requirement.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/properties"
            className="rounded-[4px] border border-gold px-5 py-2.5 text-xs uppercase tracking-[0.1em] text-gold-light hover:bg-gold hover:text-[#14100a]"
          >
            Browse properties
          </Link>
          <Link
            href="/#contact"
            className="rounded-[4px] border border-line-soft px-5 py-2.5 text-xs uppercase tracking-[0.1em] text-ivory-dim hover:border-gold hover:text-gold-light"
          >
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}
