import Link from "next/link";
import { Camera, Lock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { categories, navLinks, siteConfig, whatsappLink } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative mt-10 border-t border-line-soft bg-ink-2/60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--color-line-strong),transparent)]"
      />

      <div className="wrap py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/raj-adhiraj-logo.png"
                alt=""
                width={48}
                height={48}
                className="size-12 rounded-full ring-1 ring-line"
              />
              <div>
                <div className="font-display text-[15px] tracking-[0.14em] text-gold-light">
                  RAJA DHIRAJ
                </div>
                <div className="mt-1 text-[8.5px] uppercase tracking-[0.3em] text-ivory-mute">
                  Real Estate Service
                </div>
              </div>
            </div>

            <p className="mt-5 max-w-xs text-[13px] leading-[1.85] text-ivory-dim">
              {siteConfig.promise} Land, plots, commercial and industrial property — sourced,
              verified and closed with trust.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex size-9 items-center justify-center rounded-full border border-line-soft text-ivory-dim transition-colors hover:border-gold hover:text-gold-light"
              >
                <Camera className="size-4" aria-hidden="true" />
              </a>
              <a
                href={whatsappLink("Hello Raja Dhiraj, I would like to enquire.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex size-9 items-center justify-center rounded-full border border-line-soft text-ivory-dim transition-colors hover:border-gold hover:text-gold-light"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Email"
                className="inline-flex size-9 items-center justify-center rounded-full border border-line-soft text-ivory-dim transition-colors hover:border-gold hover:text-gold-light"
              >
                <Mail className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Site">
            <h2 className="text-[10px] uppercase tracking-[0.26em] text-gold">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13px] text-ivory-dim transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Categories">
            <h2 className="text-[10px] uppercase tracking-[0.26em] text-gold">Categories</h2>
            <ul className="mt-4 space-y-2.5">
              {categories.map((category) => (
                <li key={category.value}>
                  <Link
                    href={`/properties?category=${category.value}`}
                    className="text-[13px] text-ivory-dim transition-colors hover:text-gold-light"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[10px] uppercase tracking-[0.26em] text-gold">Reach us</h2>
            <ul className="mt-4 space-y-3">
              {siteConfig.contacts.map((contact) => (
                <li key={contact.tel}>
                  <a
                    href={`tel:${contact.tel}`}
                    className="group flex items-start gap-2.5 text-[13px] text-ivory-dim transition-colors hover:text-gold-light"
                  >
                    <Phone className="mt-0.5 size-3.5 flex-none text-gold-deep" aria-hidden="true" />
                    <span>
                      <span className="block text-[10px] uppercase tracking-[0.14em] text-ivory-mute">
                        {contact.name}
                      </span>
                      <span className="tabular-nums">{contact.phone}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-2.5 text-[13px] text-ivory-dim">
                <MapPin className="mt-0.5 size-3.5 flex-none text-gold-deep" aria-hidden="true" />
                {siteConfig.office}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 hairline" />

        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-[11px] text-ivory-mute">
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <span className="font-quote text-[13px] italic text-gold-deep">
              {siteConfig.tagline}
            </span>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-ivory-mute transition-colors hover:text-gold-light"
            >
              <Lock className="size-3" aria-hidden="true" />
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
