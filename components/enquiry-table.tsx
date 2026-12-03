"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { enquiryStatusLabels, formatDate } from "@/lib/format";

export type AdminEnquiry = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  interest: string | null;
  region: string | null;
  message: string | null;
  source: string;
  status: string;
  propertyTitle: string | null;
  createdAt: string;
};

const statusStyles: Record<string, string> = {
  NEW: "border-gold text-gold-light",
  CONTACTED: "border-peacock/60 text-[#8fd3b6]",
  QUALIFIED: "border-peacock text-[#8fd3b6]",
  CLOSED: "border-line-soft text-ivory-dim",
  SPAM: "border-maroon/60 text-[#e8a5a7]",
};

export function EnquiryTable({ initialEnquiries }: { initialEnquiries: AdminEnquiry[] }) {
  const router = useRouter();
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function updateStatus(id: string, status: string) {
    setPendingId(id);
    setError(null);

    try {
      const response = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      const payload = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "Could not update the enquiry.");

      router.refresh();
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Could not update.");
    } finally {
      setPendingId(null);
    }
  }

  if (initialEnquiries.length === 0) {
    return (
      <p className="rounded-[10px] border border-line-soft p-12 text-center text-sm text-ivory-dim">
        No enquiries yet. New website enquiries will appear here.
      </p>
    );
  }

  return (
    <div>
      {error ? <p className="mb-4 text-sm text-[#e8a5a7]">{error}</p> : null}

      <div className="space-y-3">
        {initialEnquiries.map((enquiry) => (
          <article key={enquiry.id} className="rounded-[10px] border border-line-soft p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-base text-ivory">{enquiry.name}</h2>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] uppercase tracking-[0.12em] ${
                      statusStyles[enquiry.status] ?? statusStyles.NEW
                    }`}
                  >
                    {enquiryStatusLabels[enquiry.status] ?? enquiry.status}
                  </span>
                  <span className="text-[11px] text-ivory-dim">
                    {formatDate(enquiry.createdAt)} · {enquiry.source}
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ivory-dim">
                  <a href={`tel:${enquiry.phone}`} className="hover:text-gold-light">
                    {enquiry.phone}
                  </a>
                  {enquiry.email ? (
                    <a href={`mailto:${enquiry.email}`} className="hover:text-gold-light">
                      {enquiry.email}
                    </a>
                  ) : null}
                  {enquiry.interest ? <span>Interest: {enquiry.interest}</span> : null}
                  {enquiry.region ? <span>Region: {enquiry.region}</span> : null}
                  {enquiry.propertyTitle ? <span>Property: {enquiry.propertyTitle}</span> : null}
                </div>

                {enquiry.message ? (
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed whitespace-pre-line text-ivory-dim">
                    {enquiry.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={`https://wa.me/${enquiry.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-[4px] border border-line-soft px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] text-ivory-dim hover:border-peacock hover:text-[#8fd3b6]"
                >
                  WhatsApp
                </a>
                <select
                  aria-label={`Status for ${enquiry.name}`}
                  value={enquiry.status}
                  disabled={pendingId === enquiry.id}
                  onChange={(event) => updateStatus(enquiry.id, event.target.value)}
                  className="rounded-[4px] border border-line-soft bg-ink-2 px-2.5 py-1.5 text-[11px] uppercase tracking-[0.1em] text-ivory-dim focus:border-gold focus:outline-none disabled:opacity-60"
                >
                  {Object.entries(enquiryStatusLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
