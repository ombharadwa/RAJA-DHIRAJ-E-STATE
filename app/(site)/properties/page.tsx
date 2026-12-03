import type { Metadata } from "next";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { PropertyCard, type PropertyCardData } from "@/components/property-card";
import { Reveal } from "@/components/reveal";
import { PropertyCategory } from "@/lib/generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import { categories, regions } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Properties",
  description:
    "Browse verified land, plots, commercial and industrial properties across Gujarat with Raja Dhiraj Real Estate Service.",
};

type SearchParams = Promise<{ category?: string; region?: string }>;

export default async function PropertiesPage({ searchParams }: { searchParams: SearchParams }) {
  const { category, region } = await searchParams;

  const activeCategory = categories.find((item) => item.value === category)?.value;
  const activeRegion =
    region && regions.includes(region as (typeof regions)[number]) ? region : undefined;

  let properties: PropertyCardData[] = [];
  let loadError = false;

  try {
    properties = await prisma.property.findMany({
      where: {
        status: { in: ["AVAILABLE", "RESERVED"] },
        ...(activeCategory ? { category: activeCategory as PropertyCategory } : {}),
        ...(activeRegion ? { region: activeRegion } : {}),
      },
      orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
      select: {
        slug: true,
        title: true,
        category: true,
        status: true,
        region: true,
        location: true,
        areaValue: true,
        areaUnit: true,
        priceInr: true,
        priceLabel: true,
        summary: true,
      },
    });
  } catch (error) {
    console.error("Could not load properties", error);
    loadError = true;
  }

  const buildHref = (next: { category?: string; region?: string }) => {
    const params = new URLSearchParams();
    const nextCategory = "category" in next ? next.category : activeCategory;
    const nextRegion = "region" in next ? next.region : activeRegion;
    if (nextCategory) params.set("category", nextCategory);
    if (nextRegion) params.set("region", nextRegion);
    const query = params.toString();
    return query ? `/properties?${query}` : "/properties";
  };

  const hasFilters = Boolean(activeCategory || activeRegion);

  return (
    <div className="pt-32 pb-24 sm:pt-36">
      <div className="wrap">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Current Listings</span>
          <h1 className="display-xl mt-4">Properties across Gujarat</h1>
          <p className="lede mt-5">
            Every listing below has passed our document and title checks. Filter by category or
            region, or call us for options that aren&apos;t published yet.
          </p>
        </Reveal>

        <Reveal delay={80} className="mt-12">
          <div className="card p-5 sm:p-6">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-gold">
              <SlidersHorizontal className="size-3.5" aria-hidden="true" />
              Filter
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href={buildHref({ category: undefined })}
                className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.1em] transition-colors ${
                  activeCategory
                    ? "border-line-soft text-ivory-dim hover:border-line-strong hover:text-ivory"
                    : "border-gold bg-gold text-[#14100a]"
                }`}
              >
                All categories
              </Link>
              {categories.map((item) => (
                <Link
                  key={item.value}
                  href={buildHref({ category: item.value })}
                  className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.1em] transition-colors ${
                    activeCategory === item.value
                      ? "border-gold bg-gold text-[#14100a]"
                      : "border-line-soft text-ivory-dim hover:border-line-strong hover:text-ivory"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href={buildHref({ region: undefined })}
                className={`rounded-[3px] border px-3 py-1.5 text-[11px] transition-colors ${
                  activeRegion
                    ? "border-line-soft text-ivory-dim hover:border-peacock hover:text-ivory"
                    : "border-peacock bg-peacock/15 text-ivory"
                }`}
              >
                All regions
              </Link>
              {regions.map((item) => (
                <Link
                  key={item}
                  href={buildHref({ region: item })}
                  className={`rounded-[3px] border px-3 py-1.5 text-[11px] transition-colors ${
                    activeRegion === item
                      ? "border-peacock bg-peacock/15 text-ivory"
                      : "border-line-soft text-ivory-dim hover:border-peacock hover:text-ivory"
                  }`}
                >
                  {item}
                </Link>
              ))}
            </div>

            {hasFilters ? (
              <div className="mt-4 border-t border-line-soft pt-4">
                <Link
                  href="/properties"
                  className="text-[10.5px] uppercase tracking-[0.16em] text-gold-deep transition-colors hover:text-gold-light"
                >
                  Clear all filters
                </Link>
              </div>
            ) : null}
          </div>
        </Reveal>

        <p className="mt-8 text-center text-[10.5px] uppercase tracking-[0.2em] text-ivory-mute">
          {loadError
            ? "Listings are temporarily unavailable"
            : `${properties.length} ${properties.length === 1 ? "property" : "properties"} found`}
        </p>

        {properties.length > 0 ? (
          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property, index) => (
              <Reveal key={property.slug} delay={index * 55}>
                <PropertyCard property={property} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-7 rounded-[10px] border border-line-soft p-14 text-center">
            <p className="mx-auto max-w-md text-sm leading-relaxed text-ivory-dim">
              {loadError
                ? "We could not load the listings right now. Please call or WhatsApp us and we will share options directly."
                : "No properties match that filter yet. Tell us what you need and we will source it."}
            </p>
            <Link href="/#contact" className="btn-gold mt-7">
              Send a requirement
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
