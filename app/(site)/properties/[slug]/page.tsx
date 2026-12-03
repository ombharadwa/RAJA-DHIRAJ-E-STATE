import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CircleCheck, MapPin, Ruler, Tag } from "lucide-react";
import { EnquiryCta } from "@/components/cta";
import { EnquiryForm } from "@/components/enquiry-form";
import { LandRecord } from "@/components/land-record";
import { Reveal } from "@/components/reveal";
import { categoryLabels, formatArea, formatPrice, statusLabels } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };

async function getProperty(slug: string) {
  try {
    return await prisma.property.findFirst({
      where: { slug, status: { in: ["AVAILABLE", "RESERVED", "SOLD"] } },
    });
  } catch (error) {
    console.error("Could not load property", error);
    return null;
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = await getProperty(slug);

  if (!property) {
    return { title: "Property not found" };
  }

  return {
    title: property.title,
    description: property.summary,
    openGraph: {
      title: property.title,
      description: property.summary,
      type: "article",
    },
  };
}

const statusStyles: Record<string, string> = {
  AVAILABLE: "border-peacock/70 bg-peacock/15 text-[#8fd3b6]",
  RESERVED: "border-gold/60 bg-gold/12 text-gold-light",
  SOLD: "border-maroon/70 bg-maroon/20 text-[#e8a5a7]",
};

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const property = await getProperty(slug);

  if (!property) {
    notFound();
  }

  const area = formatArea(property.areaValue, property.areaUnit);
  const price = formatPrice(property.priceInr, property.priceLabel);
  const isAvailable = property.status === "AVAILABLE";

  return (
    <div className="pt-28 pb-24 sm:pt-32">
      <div className="wrap">
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.18em] text-ivory-mute transition-colors hover:text-gold-light"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          All properties
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[10px] uppercase tracking-[0.24em] text-gold">
                  {categoryLabels[property.category] ?? property.category}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-1 text-[9.5px] uppercase tracking-[0.14em] ${
                    statusStyles[property.status] ?? "border-line-soft text-ivory-mute"
                  }`}
                >
                  {statusLabels[property.status] ?? property.status}
                </span>
              </div>

              <h1 className="display-lg mt-4">{property.title}</h1>

              <p className="lede mt-5">{property.summary}</p>

              <dl className="mt-9 grid gap-3 sm:grid-cols-3">
                {[
                  { icon: Tag, label: "Price", value: price, gold: true },
                  { icon: Ruler, label: "Area", value: area ?? "On request" },
                  { icon: MapPin, label: "Region", value: property.region },
                ].map((item) => (
                  <div key={item.label} className="card px-5 py-4">
                    <dt className="flex items-center gap-2 text-[9.5px] uppercase tracking-[0.18em] text-gold-deep">
                      <item.icon className="size-3.5" aria-hidden="true" />
                      {item.label}
                    </dt>
                    <dd
                      className={`mt-2 text-[13.5px] ${
                        item.gold ? "font-display text-gold-light" : "text-ivory-dim"
                      }`}
                    >
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {property.description ? (
                <div className="mt-12">
                  <h2 className="font-display text-[15px] tracking-[0.08em] text-ivory">
                    About this property
                  </h2>
                  <p className="mt-4 text-[14px] leading-[1.9] whitespace-pre-line text-ivory-dim">
                    {property.description}
                  </p>
                </div>
              ) : null}

              <LandRecord property={property} />

              {property.highlights.length > 0 ? (
                <div className="mt-12">
                  <h2 className="font-display text-[15px] tracking-[0.08em] text-ivory">
                    Highlights
                  </h2>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {property.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 rounded-[6px] border border-line-soft px-4 py-3 text-[13px] text-ivory-dim"
                      >
                        <CircleCheck
                          className="mt-0.5 size-3.5 flex-none text-gold"
                          aria-hidden="true"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="mt-10 rounded-[10px] border border-line-soft px-5 py-4 text-[12.5px] text-ivory-dim">
                <p>
                  <span className="text-gold-deep">Location:</span>{" "}
                  {property.location ?? property.region}
                  {property.district ? `, ${property.district} district` : ""}
                </p>
                <p className="mt-2">
                  <span className="text-gold-deep">Reference:</span>{" "}
                  <span className="font-mono text-[11.5px]">{property.slug}</span>
                </p>
              </div>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={100}>
              <div className="card-gold p-7">
                <h2 className="font-display text-[15px] tracking-[0.06em] text-ivory">
                  {isAvailable ? "Enquire about this property" : "Ask about similar options"}
                </h2>
                <p className="mt-2.5 text-[12.5px] leading-relaxed text-ivory-dim">
                  {isAvailable
                    ? "Send your details and we will call you back with site visit options."
                    : "This one is no longer open, but we usually have similar options in the same corridor."}
                </p>

                <div className="mt-6">
                  <EnquiryForm
                    propertyId={property.id}
                    propertyTitle={property.title}
                    defaultInterest={property.category}
                    compact
                  />
                </div>

                <div className="mt-7 border-t border-line-soft pt-6">
                  <p className="text-[9.5px] uppercase tracking-[0.2em] text-gold">
                    Prefer to talk now?
                  </p>
                  <div className="mt-3 space-y-2 text-[13px] text-ivory-dim">
                    {siteConfig.contacts.map((contact) => (
                      <a
                        key={contact.tel}
                        href={`tel:${contact.tel}`}
                        className="flex items-center justify-between gap-3 transition-colors hover:text-gold-light"
                      >
                        <span>{contact.name}</span>
                        <span className="tabular-nums">{contact.phone}</span>
                      </a>
                    ))}
                  </div>
                  <div className="mt-5">
                    <EnquiryCta
                      label="WhatsApp us"
                      className="w-full"
                      message={`Hello Raja Dhiraj, I am interested in "${property.title}" (${property.slug}).`}
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </div>
  );
}
