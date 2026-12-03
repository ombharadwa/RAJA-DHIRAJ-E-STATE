"use client";

import { useState } from "react";
import { CircleCheck, LoaderCircle, Send } from "lucide-react";
import { categories, whatsappLink } from "@/lib/site";

type FormState = "idle" | "submitting" | "success" | "error";

const inputClass =
  "w-full rounded-[4px] border border-line-soft bg-ink px-3.5 py-3 font-body text-[13.5px] text-ivory placeholder:text-ivory-mute/70 transition-colors focus:border-gold focus:bg-ink-2 focus:outline-none";
const labelClass = "mb-2 block text-[9.5px] uppercase tracking-[0.2em] text-gold-deep";

export function EnquiryForm({
  propertyId,
  propertyTitle,
  defaultInterest,
  compact = false,
}: {
  propertyId?: string;
  propertyTitle?: string;
  defaultInterest?: string;
  compact?: boolean;
}) {
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    interest: defaultInterest ?? "",
    region: "",
    message: "",
  });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setError(null);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          interest: values.interest || null,
          propertyId: propertyId ?? null,
          source: propertyId ? "property-page" : "website",
        }),
      });

      const payload = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(payload.error ?? "Could not send your enquiry.");
      }

      setState("success");
      setValues({
        name: "",
        phone: "",
        email: "",
        interest: defaultInterest ?? "",
        region: "",
        message: "",
      });
    } catch (submitError) {
      setState("error");
      setError(submitError instanceof Error ? submitError.message : "Something went wrong.");
    }
  }

  if (state === "success") {
    return (
      <div className="rounded-[10px] border border-line-strong bg-[radial-gradient(420px_220px_at_50%_0%,rgba(205,160,62,0.14),transparent)] p-9 text-center">
        <CircleCheck className="mx-auto size-9 text-gold-light" aria-hidden="true" />
        <h3 className="mt-4 font-display text-[16px] tracking-[0.04em] text-ivory">
          Enquiry received
        </h3>
        <p className="mt-3 text-[13px] leading-relaxed text-ivory-dim">
          Thank you — we have your details and will call you back shortly. For anything urgent,
          message us directly on WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <a
            href={whatsappLink(
              propertyTitle
                ? `Hello Raja Dhiraj, I just enquired about "${propertyTitle}".`
                : "Hello Raja Dhiraj, I just sent an enquiry through your website.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold !px-5 !py-2.5 !text-[10.5px]"
          >
            Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setState("idle")}
            className="btn-outline !px-5 !py-2.5 !text-[10.5px]"
          >
            Send another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label htmlFor="enquiry-name" className={labelClass}>
            Full name
          </label>
          <input
            id="enquiry-name"
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Your name"
            className={inputClass}
            value={values.name}
            onChange={(event) => setValues({ ...values, name: event.target.value })}
          />
        </div>
        <div>
          <label htmlFor="enquiry-phone" className={labelClass}>
            Phone number
          </label>
          <input
            id="enquiry-phone"
            required
            type="tel"
            maxLength={20}
            autoComplete="tel"
            placeholder="+91 00000 00000"
            className={inputClass}
            value={values.phone}
            onChange={(event) => setValues({ ...values, phone: event.target.value })}
          />
        </div>
      </div>

      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label htmlFor="enquiry-interest" className={labelClass}>
            I&apos;m interested in
          </label>
          <select
            id="enquiry-interest"
            className={inputClass}
            value={values.interest}
            onChange={(event) => setValues({ ...values, interest: event.target.value })}
          >
            <option value="">Not sure yet</option>
            {categories.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="enquiry-region" className={labelClass}>
            Preferred region
          </label>
          <input
            id="enquiry-region"
            maxLength={120}
            placeholder="e.g. Ahmedabad, Dholera..."
            className={inputClass}
            value={values.region}
            onChange={(event) => setValues({ ...values, region: event.target.value })}
          />
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-email" className={labelClass}>
          Email <span className="normal-case tracking-normal text-ivory-mute">(optional)</span>
        </label>
        <input
          id="enquiry-email"
          type="email"
          maxLength={160}
          autoComplete="email"
          placeholder="you@example.com"
          className={inputClass}
          value={values.email}
          onChange={(event) => setValues({ ...values, email: event.target.value })}
        />
      </div>

      <div>
        <label htmlFor="enquiry-message" className={labelClass}>
          Your requirement
        </label>
        <textarea
          id="enquiry-message"
          rows={compact ? 3 : 4}
          maxLength={2000}
          placeholder="Budget, size, purpose — anything that helps us shortlist better"
          className={`${inputClass} resize-y`}
          value={values.message}
          onChange={(event) => setValues({ ...values, message: event.target.value })}
        />
      </div>

      {error ? (
        <p role="alert" className="text-[12.5px] text-[#e8a5a7]">
          {error}
        </p>
      ) : null}

      <button type="submit" disabled={state === "submitting"} className="btn-gold w-full">
        {state === "submitting" ? (
          <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-4" aria-hidden="true" />
        )}
        {state === "submitting" ? "Sending…" : "Send Enquiry"}
      </button>

      <p className="text-center text-[11px] text-ivory-mute">
        Only genuine buyers &amp; sellers, please. We never share your details.
      </p>
    </form>
  );
}
