"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Building, Inbox, LogOut } from "lucide-react";

const links = [
  { href: "/admin/properties", label: "Properties", icon: Building },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
];

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function signOut() {
    await fetch("/api/admin/session", { method: "DELETE" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <nav className="flex flex-wrap items-center gap-2">
      {links.map((link) => {
        const active = pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`inline-flex items-center gap-2 rounded-[4px] border px-4 py-2 text-[11px] uppercase tracking-[0.12em] transition-colors ${
              active
                ? "border-gold bg-gold text-[#14100a]"
                : "border-line-soft text-ivory-dim hover:border-line-strong hover:text-gold-light"
            }`}
          >
            <link.icon className="size-3.5" aria-hidden="true" />
            {link.label}
          </Link>
        );
      })}
      <button
        type="button"
        onClick={signOut}
        className="inline-flex items-center gap-2 rounded-[4px] border border-line-soft px-4 py-2 text-[11px] uppercase tracking-[0.12em] text-ivory-dim transition-colors hover:border-maroon hover:text-[#e8a5a7]"
      >
        <LogOut className="size-3.5" aria-hidden="true" />
        Sign out
      </button>
    </nav>
  );
}
