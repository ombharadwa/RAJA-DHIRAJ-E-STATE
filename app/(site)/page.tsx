import Link from "next/link";
import {
  ArrowRight,
  Building,
  Camera,
  Factory,
  LandPlot,
  Mail,
  MapPin,
  Phone,
  Quote,
  ShieldCheck,
  Sprout,
  Users,
} from "lucide-react";
import { EnquiryCta, OutlineLink } from "@/components/cta";
import { EnquiryForm } from "@/components/enquiry-form";
import { PropertyCard, type PropertyCardData } from "@/components/property-card";
import { Reveal } from "@/components/reveal";
import { Section, SectionHeading } from "@/components/section";
import { prisma } from "@/lib/prisma";
import { categories, processSteps, regions, siteConfig, trustPoints } from "@/lib/site";

export const dynamic = "force-dynamic";

const categoryIcons = {
  LAND: Sprout,
  PLOTS: LandPlot,
  COMMERCIAL: Building,
  INDUSTRIAL: Factory,
} as const;

async function getFeaturedProperties(): Promise<PropertyCardData[]> {
  try {
    return await prisma.property.findMany({
      where: { status: "AVAILABLE" },
      orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
      take: 3,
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
    console.error("Could not load featured properties", error);
    return [];
  }
}

export default async function HomePage() {
  const featured = await getFeaturedProperties();

  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 lg:pt-44 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_520px_at_50%_-10%,rgba(205,160,62,0.14),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--color-line-strong),transparent)]"
        />

        <div className="wrap relative">
          <div className="mx-auto max-w-4xl text-center">
            <span className="animate-rise eyebrow">All over Gujarat · Since day one</span>

            <h1 className="animate-rise display-xl mt-6 [text-wrap:normal]">
              Every acre carries a story{" "}
              <span className="gold-text">worth trusting.</span>
            </h1>

            <p className="animate-rise lede mx-auto mt-6 max-w-xl">
              Land, plots, commercial and industrial real estate — sourced, verified and closed
              with the same word we open every conversation with: trust.
            </p>

            <div className="animate-rise mt-9 flex flex-wrap justify-center gap-3">
              <EnquiryCta label="Enquire Now" />
              <OutlineLink href="/properties">Browse properties</OutlineLink>
            </div>
          </div>

          <div className="animate-rise relative mx-auto mt-14 w-full max-w-[300px] sm:max-w-[340px]">
            <div
              aria-hidden="true"
              className="animate-halo absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(205,160,62,0.3),transparent_68%)] blur-2xl"
            />
            <div className="relative aspect-square overflow-hidden rounded-full ring-1 ring-line-strong shadow-[0_40px_100px_-40px_rgba(0,0,0,0.95)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/raj-adhiraj-logo.png"
                alt="Raja Dhiraj Real Estate Service emblem"
                width={520}
                height={520}
                className="size-full object-cover"
              />
            </div>

            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-line-strong bg-ink/90 px-5 py-2 whitespace-nowrap backdrop-blur-sm">
              <span className="font-quote text-[13px] italic text-gold">
                राजा धिराज · Real Estate Service
              </span>
            </div>
          </div>

          <dl className="animate-rise mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-4 border-t border-line-soft pt-8">
            {[
              ["12", "Districts covered"],
              ["4", "Categories"],
              ["100%", "Title-checked"],
            ].map(([value, label]) => (
              <div key={label} className="text-center">
                <dt className="font-display text-[24px] leading-none text-gold-light">{value}</dt>
                <dd className="mt-2 text-[10px] uppercase leading-relaxed tracking-[0.16em] text-ivory-mute">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────────── Marquee ───────────── */}
      <div className="relative overflow-hidden border-y border-line-soft bg-ink-2/50 py-4">
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-10" aria-hidden={copy === 1}>
              {[...regions, ...regions].map((region, index) => (
                <span
                  key={`${copy}-${region}-${index}`}
                  className="flex items-center gap-10 text-[11px] uppercase tracking-[0.28em] text-ivory-mute"
                >
                  {region}
                  <span className="size-1 rounded-full bg-gold-deep" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ───────────── About ───────────── */}
      <Section id="about">
        <div className="wrap grid items-start gap-14 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Your Trust, Our Commitment"
              title="About Raja Dhiraj"
            />
            <div className="mt-6 space-y-4 text-[14.5px] leading-[1.9] text-ivory-dim">
              <p>
                Raja Dhiraj Real Estate Service works across Gujarat to connect people with land,
                plots, commercial and industrial property that genuinely fits their purpose —
                whether that purpose is building, farming, warehousing or investing.
              </p>
              <p>
                We built this practice on a simple idea: a real estate decision is easier when
                someone on your side has already checked what needs checking. Titles, layouts,
                zoning, access — the parts that don&apos;t show up in a photograph.
              </p>
            </div>

            <dl className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {[
                ["Coverage", "Active across districts all over Gujarat"],
                ["Categories", "Land · Plots · Commercial · Industrial"],
                ["Approach", "Verified listings, honest guidance"],
                ["Promise", "We find the right property for you"],
              ].map(([key, value]) => (
                <div key={key} className="border-t border-line-soft pt-3.5">
                  <dt className="font-display text-[12.5px] tracking-[0.1em] text-gold-light">
                    {key}
                  </dt>
                  <dd className="mt-1.5 text-[12.5px] leading-relaxed text-ivory-dim">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={120}>
            <figure className="card-gold relative overflow-hidden p-8 sm:p-10">
              <Quote
                className="absolute -top-2 right-4 size-20 text-gold/10"
                aria-hidden="true"
              />
              <blockquote className="relative font-decorative text-[17px] leading-[1.75] tracking-[0.02em] text-gold">
                &quot;राजा&quot; means a ruler, one who leads with authority.
                <br />
                &quot;धिराज&quot; means patience and steady resolve.
              </blockquote>
              <div className="my-6 hairline" />
              <p className="relative text-[13.5px] leading-[1.85] text-ivory-dim">
                We chose the name because a good real estate deal is built the same way — with
                authority, patience and a promise kept.
              </p>
              <figcaption className="mt-6 text-[10px] uppercase tracking-[0.24em] text-gold-deep">
                {siteConfig.legalName}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Section>

      {/* ───────────── Categories ───────────── */}
      <Section id="services" className="border-y border-line-soft bg-ink-2/40">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              eyebrow="What We Deal In"
              title="Four categories, one standard of diligence"
              body="Every listing we bring you has been looked at the way we'd look at it for our own family."
            />
          </Reveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => {
              const Icon = categoryIcons[category.value];
              return (
                <Reveal key={category.value} delay={index * 70}>
                  <Link
                    href={`/properties?category=${category.value}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[10px] border border-line-soft bg-ink p-7 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-line-strong"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,rgba(205,160,62,0.12),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <span className="relative inline-flex size-12 items-center justify-center rounded-full border border-line-strong text-gold-light transition-colors duration-500 group-hover:border-gold group-hover:bg-gold/10">
                      <Icon className="size-5.5" aria-hidden="true" />
                    </span>
                    <h3 className="relative mt-6 font-display text-[14px] tracking-[0.14em] text-ivory">
                      {category.label.toUpperCase()}
                    </h3>
                    <p className="relative mt-3 flex-1 text-[12.5px] leading-[1.8] text-ivory-dim">
                      {category.blurb}
                    </p>
                    <span className="relative mt-6 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-gold-deep transition-colors duration-300 group-hover:text-gold-light">
                      Explore
                      <ArrowRight
                        className="size-3 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ───────────── Featured properties ───────────── */}
      <Section id="properties">
        <div className="wrap">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                align="left"
                eyebrow="Current Listings"
                title="Verified properties on the market"
                body="A short selection from our live inventory. Every listing has passed our document and title checks."
              />
              <OutlineLink href="/properties" className="hidden shrink-0 sm:inline-flex">
                View all
              </OutlineLink>
            </div>
          </Reveal>

          {featured.length > 0 ? (
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((property, index) => (
                <Reveal key={property.slug} delay={index * 70}>
                  <PropertyCard property={property} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mt-12 rounded-[10px] border border-line-soft p-12 text-center text-sm text-ivory-dim">
              Listings are being updated. Call or WhatsApp us and we&apos;ll share what&apos;s
              available in your region today.
            </p>
          )}

          <div className="mt-10 text-center sm:hidden">
            <OutlineLink href="/properties">Browse all properties</OutlineLink>
          </div>
        </div>
      </Section>

      {/* ───────────── Regions ───────────── */}
      <Section id="regions" className="border-y border-line-soft bg-ink-2/40">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              eyebrow="Where We Work"
              title="All over Gujarat, one district at a time"
              body="Actively sourcing and closing deals across these regions — reach out if yours isn't listed; we likely still cover it."
            />
          </Reveal>

          <Reveal className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-2.5">
            {regions.map((region) => (
              <Link key={region} href={`/properties?region=${encodeURIComponent(region)}`} className="chip">
                <MapPin className="size-3 text-gold-deep" aria-hidden="true" />
                {region}
              </Link>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* ───────────── Process ───────────── */}
      <Section id="process">
        <div className="wrap">
          <Reveal>
            <SectionHeading eyebrow="How It Works" title="From first call to sale deed" />
          </Reveal>

          <div className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <div
              aria-hidden="true"
              className="absolute top-6 right-[10%] left-[10%] hidden h-px bg-[linear-gradient(90deg,transparent,var(--color-line-strong),transparent)] lg:block"
            />
            {processSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 70} className="relative">
                <div className="relative z-2 mb-5 inline-flex size-12 items-center justify-center rounded-full border border-line-strong bg-ink font-display text-[14px] text-gold-light">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="font-display text-[14px] tracking-[0.06em] text-ivory">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-[1.8] text-ivory-dim">{step.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ───────────── Trust ───────────── */}
      <Section id="trust" className="border-y border-line-soft bg-ink-2/40">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
          <Reveal>
            <SectionHeading align="left" eyebrow="Why People Choose Us" title="Trust, in practice" />
            <ul className="mt-8">
              {trustPoints.map((point, index) => (
                <li
                  key={point.title}
                  className="flex gap-4 border-b border-line-soft py-5 last:border-b-0"
                >
                  <span className="w-7 flex-none font-display text-[12px] text-gold-deep">
                    {["I.", "II.", "III.", "IV."][index]}
                  </span>
                  <span className="text-[13.5px] leading-[1.8] text-ivory-dim">
                    <b className="font-medium text-ivory">{point.title}</b> {point.body}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="card-gold p-9 text-center sm:p-11">
              <ShieldCheck className="mx-auto size-8 text-gold" aria-hidden="true" />
              <p className="mt-5 font-quote text-[18px] leading-[1.75] text-ivory italic">
                Your Trust, Our Commitment — we find the right property for you.
              </p>
              <div className="my-6 hairline" />
              <div className="text-[10px] uppercase tracking-[0.24em] text-gold">
                {siteConfig.legalName}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ───────────── Instagram ───────────── */}
      <Section id="instagram">
        <div className="wrap">
          <Reveal>
            <div className="relative overflow-hidden rounded-[12px] border border-line-soft bg-[linear-gradient(120deg,rgba(205,160,62,0.08),rgba(29,95,71,0.06))] px-7 py-9 sm:px-12 sm:py-11">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-gold/10 blur-3xl"
              />
              <div className="relative flex flex-wrap items-center justify-between gap-7">
                <div className="flex items-center gap-5">
                  <div className="flex size-13 items-center justify-center rounded-[14px] border border-line-strong bg-ink/60">
                    <Camera className="size-6 text-gold-light" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-[16px] tracking-[0.04em] text-ivory">
                      {siteConfig.instagramHandle}
                    </h3>
                    <p className="mt-1.5 max-w-md text-[12.5px] leading-relaxed text-ivory-dim">
                      New listings, plot updates and site visit reels — follow for the latest all
                      over Gujarat.
                    </p>
                  </div>
                </div>
                <OutlineLink href={siteConfig.instagram} external>
                  View Instagram
                </OutlineLink>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ───────────── Contact ───────────── */}
      <Section id="contact" className="border-t border-line-soft">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              eyebrow="Get In Touch"
              title="Tell us what you're looking for"
              body="Share a few details and we'll get back with options that fit — no obligation."
            />
          </Reveal>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <Reveal>
              <div className="card p-7 sm:p-9">
                <EnquiryForm />
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="lg:border-l lg:border-line-soft lg:pl-14">
                <h3 className="font-display text-[15px] tracking-[0.06em] text-ivory">
                  Direct Contact
                </h3>

                <div className="mt-7 space-y-6">
                  {siteConfig.contacts.map((contact) => (
                    <div key={contact.tel} className="flex gap-4">
                      <div className="flex size-10 flex-none items-center justify-center rounded-full border border-line-strong">
                        <Phone className="size-4 text-gold-light" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.18em] text-gold">
                          {contact.name}
                        </div>
                        <a
                          href={`tel:${contact.tel}`}
                          className="mt-1 block text-[14px] tabular-nums text-ivory-dim transition-colors hover:text-gold-light"
                        >
                          {contact.phone}
                        </a>
                      </div>
                    </div>
                  ))}

                  <div className="flex gap-4">
                    <div className="flex size-10 flex-none items-center justify-center rounded-full border border-line-strong">
                      <Mail className="size-4 text-gold-light" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-gold">Email</div>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="mt-1 block text-[14px] break-all text-ivory-dim transition-colors hover:text-gold-light"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex size-10 flex-none items-center justify-center rounded-full border border-line-strong">
                      <MapPin className="size-4 text-gold-light" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-gold">Office</div>
                      <div className="mt-1 text-[14px] text-ivory-dim">{siteConfig.office}</div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex size-10 flex-none items-center justify-center rounded-full border border-line-strong">
                      <Camera className="size-4 text-gold-light" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-gold">
                        Instagram
                      </div>
                      <a
                        href={siteConfig.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block text-[14px] text-gold-light"
                      >
                        {siteConfig.instagramHandle}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-9 flex items-center gap-2.5 rounded-full border border-line-strong px-5 py-3">
                  <Users className="size-4.5 flex-none text-gold-light" aria-hidden="true" />
                  <span className="text-[11.5px] tracking-[0.04em] text-gold-light">
                    Only genuine buyers &amp; sellers, please
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
