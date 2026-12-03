import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { AdminNav } from "@/components/admin-nav";
import { isAdmin } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }

  return (
    <div className="relative min-h-screen pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(700px_320px_at_20%_0%,rgba(205,160,62,0.09),transparent_70%)]"
      />

      <header className="relative border-b border-line-soft bg-ink-2/60 backdrop-blur-sm">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-5">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/raj-adhiraj-logo.png"
              alt=""
              width={40}
              height={40}
              className="size-10 rounded-full ring-1 ring-line"
            />
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-1 text-[9.5px] uppercase tracking-[0.2em] text-gold-deep transition-colors hover:text-gold-light"
              >
                Raja Dhiraj
                <ArrowUpRight className="size-2.5" aria-hidden="true" />
              </Link>
              <h1 className="mt-1 font-display text-[17px] tracking-[0.04em] text-ivory">
                Admin console
              </h1>
            </div>
          </div>
          <AdminNav />
        </div>
      </header>

      <div className="wrap relative pt-8">{children}</div>
    </div>
  );
}
