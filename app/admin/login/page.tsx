import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/login-form";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_420px_at_50%_0%,rgba(205,160,62,0.12),transparent_65%)]"
      />

      <div className="relative w-full max-w-sm">
        <Link
          href="/"
          className="mb-7 inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.16em] text-ivory-mute transition-colors hover:text-gold-light"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Back to website
        </Link>

        <div className="card-gold p-8">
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
              <div className="font-display text-[12px] tracking-[0.16em] text-gold-light">
                RAJA DHIRAJ
              </div>
              <div className="mt-1 text-[8px] uppercase tracking-[0.28em] text-ivory-mute">
                Admin console
              </div>
            </div>
          </div>

          <h1 className="mt-7 font-display text-[22px] tracking-[0.02em] text-ivory">
            Sign in
          </h1>
          <p className="mt-2 mb-7 text-[12.5px] leading-relaxed text-ivory-dim">
            Manage property listings and website enquiries.
          </p>

          <LoginForm />
        </div>

        <p className="mt-6 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.16em] text-ivory-mute">
          <ShieldCheck className="size-3.5 text-gold-deep" aria-hidden="true" />
          {siteConfig.legalName}
        </p>
      </div>
    </div>
  );
}
