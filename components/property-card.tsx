import Link from "next/link";
import { ArrowUpRight, MapPin, Ruler } from "lucide-react";
import { categoryLabels, formatArea, formatPrice, statusLabels } from "@/lib/format";

export type PropertyCardData = {
  slug: string;
  title: string;
  category: string;
  status: string;
  region: string;
  location: string | null;
  areaValue: number | null;
  areaUnit: string | null;
  priceInr: number | null;
  priceLabel: string | null;
  summary: string;
};

const statusStyles: Record<string, string> = {
  AVAILABLE: "border-peacock/70 bg-peacock/15 text-[#8fd3b6]",
  RESERVED: "border-gold/60 bg-gold/12 text-gold-light",
  SOLD: "border-maroon/70 bg-maroon/20 text-[#e8a5a7]",
  DRAFT: "border-line-soft bg-white/5 text-ivory-mute",
};

export function PropertyCard({ property }: { property: PropertyCardData }) {
  const area = formatArea(property.areaValue, property.areaUnit);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[10px] border border-line-soft bg-ink-2 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-line-strong hover:shadow-[0_30px_70px_-30px_rgba(0,0,0,0.9)]">
      {/* Gold sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-[linear-gradient(90deg,transparent,var(--color-gold),transparent)] transition-transform duration-700 group-hover:scale-x-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 size-56 -translate-x-1/2 rounded-full bg-gold/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
      />

      <div className="relative flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="text-[10px] uppercase tracking-[0.24em] text-gold">
            {categoryLabels[property.category] ?? property.category}
          </span>
          <span
            className={`rounded-full border px-2.5 py-1 text-[9.5px] uppercase tracking-[0.14em] ${
              statusStyles[property.status] ?? statusStyles.DRAFT
            }`}
          >
            {statusLabels[property.status] ?? property.status}
          </span>
        </div>

        <h3 className="mt-4 font-display text-[17px] leading-[1.35] tracking-[0.01em] text-ivory">
          <Link href={`/properties/${property.slug}`} className="transition-colors hover:text-gold-light">
            <span className="absolute inset-0" aria-hidden="true" />
            {property.title}
          </Link>
        </h3>

        <p className="mt-3 line-clamp-3 flex-1 text-[13px] leading-[1.75] text-ivory-dim">
          {property.summary}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line-soft pt-4">
          <div>
            <dt className="text-[9.5px] uppercase tracking-[0.18em] text-ivory-mute">Location</dt>
            <dd className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-ivory-dim">
              <MapPin className="size-3 flex-none text-gold-deep" aria-hidden="true" />
              <span className="truncate">{property.location ?? property.region}</span>
            </dd>
          </div>
          <div>
            <dt className="text-[9.5px] uppercase tracking-[0.18em] text-ivory-mute">Area</dt>
            <dd className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-ivory-dim">
              <Ruler className="size-3 flex-none text-gold-deep" aria-hidden="true" />
              <span className="truncate">{area ?? "On request"}</span>
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex items-end justify-between gap-3">
          <div>
            <div className="text-[9.5px] uppercase tracking-[0.18em] text-ivory-mute">Price</div>
            <div className="mt-1 font-display text-[15px] text-gold-light">
              {formatPrice(property.priceInr, property.priceLabel)}
            </div>
          </div>
          <span className="inline-flex size-9 items-center justify-center rounded-full border border-line-soft text-ivory-dim transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-[#14100a]">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}
