"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { navLinks, siteConfig, whatsappLink } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === "/properties" ? pathname.startsWith("/properties") : false;

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-100 transition-all duration-500 ${
          scrolled
            ? "border-b border-line-soft bg-ink/88 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="wrap flex items-center justify-between gap-6 py-3.5">
          <Link href="/" className="group flex items-center gap-3" aria-label={siteConfig.legalName}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/raj-adhiraj-logo.png"
              alt=""
              width={44}
              height={44}
              className="size-11 rounded-full ring-1 ring-line transition-shadow duration-500 group-hover:ring-gold"
            />
            <span className="leading-none">
              <span className="block font-display text-[15px] tracking-[0.14em] text-gold-light">
                RAJA DHIRAJ
              </span>
              <span className="mt-1.5 block text-[8.5px] uppercase tracking-[0.3em] text-ivory-mute">
                Real Estate Service
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-[3px] px-3.5 py-2 text-[12.5px] tracking-[0.05em] transition-colors ${
                  isActive(link.href)
                    ? "text-gold-light"
                    : "text-ivory-dim hover:text-gold-light"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-300 ${
                    isActive(link.href) ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={`tel:${siteConfig.contacts[0].tel}`}
              className="hidden items-center gap-2 rounded-[3px] px-3 py-2 text-[12.5px] text-ivory-dim transition-colors hover:text-gold-light xl:inline-flex"
            >
              <Phone className="size-3.5" aria-hidden="true" />
              {siteConfig.contacts[0].phone}
            </a>

            <Link href="/#contact" className="btn-gold hidden !px-5 !py-2.5 !text-[11px] sm:inline-flex">
              Enquire Now
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="inline-flex size-10 items-center justify-center rounded-[3px] border border-line-strong text-gold-light transition-colors hover:bg-gold/10 lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-110 lg:hidden ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          onClick={closeMenu}
          className={`absolute inset-0 bg-ink/80 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={`absolute inset-y-0 right-0 flex w-[min(88vw,360px)] flex-col border-l border-line bg-ink-2 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-line-soft px-6 py-4">
            <span className="font-display text-[13px] tracking-[0.16em] text-gold-light">
              MENU
            </span>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="inline-flex size-9 items-center justify-center rounded-[3px] border border-line-soft text-ivory-dim transition-colors hover:border-gold hover:text-gold-light"
            >
              <X className="size-4.5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-6">
            <ul className="space-y-1">
              {navLinks.map((link, index) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="flex items-baseline gap-3 border-b border-line-soft py-3.5 font-display text-[17px] tracking-[0.04em] text-ivory transition-colors hover:text-gold-light"
                  >
                    <span className="font-body text-[10px] tracking-[0.2em] text-gold-deep">
                      0{index + 1}
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-2.5">
              <Link href="/#contact" onClick={closeMenu} className="btn-gold w-full">
                Enquire Now
              </Link>
              <a
                href={whatsappLink(
                  "Hello Raja Dhiraj, I would like to enquire about a property in Gujarat.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>

            <div className="mt-8 border-t border-line-soft pt-6">
              <p className="text-[10px] uppercase tracking-[0.24em] text-gold">Talk to us</p>
              <ul className="mt-3 space-y-2">
                {siteConfig.contacts.map((contact) => (
                  <li key={contact.tel}>
                    <a
                      href={`tel:${contact.tel}`}
                      className="flex items-center justify-between gap-3 text-[13px] text-ivory-dim transition-colors hover:text-gold-light"
                    >
                      <span>{contact.name}</span>
                      <span className="tabular-nums">{contact.phone}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
