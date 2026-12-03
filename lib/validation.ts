import { PropertyCategory } from "@/lib/generated/prisma/enums";

export type EnquiryInput = {
  name: string;
  phone: string;
  email: string | null;
  interest: PropertyCategory | null;
  region: string | null;
  message: string | null;
  propertyId: string | null;
  source: string;
};

const categoryValues = new Set<string>(Object.values(PropertyCategory));

function asTrimmedString(value: unknown, maxLength: number) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, maxLength);
}

export function parseEnquiryInput(
  body: unknown,
): { ok: true; data: EnquiryInput } | { ok: false; error: string } {
  if (typeof body !== "object" || body === null) {
    return { ok: false, error: "Invalid request body." };
  }

  const raw = body as Record<string, unknown>;

  const name = asTrimmedString(raw.name, 120);
  if (!name || name.length < 2) {
    return { ok: false, error: "Please enter your full name." };
  }

  const phone = asTrimmedString(raw.phone, 20);
  const digits = phone?.replace(/\D/g, "") ?? "";
  if (!phone || digits.length < 10 || digits.length > 15) {
    return { ok: false, error: "Please enter a valid phone number." };
  }

  const email = asTrimmedString(raw.email, 160);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  const interestRaw = asTrimmedString(raw.interest, 32);
  if (interestRaw && !categoryValues.has(interestRaw)) {
    return { ok: false, error: "Please choose a valid property category." };
  }

  return {
    ok: true,
    data: {
      name,
      phone,
      email,
      interest: (interestRaw as PropertyCategory | null) ?? null,
      region: asTrimmedString(raw.region, 120),
      message: asTrimmedString(raw.message, 2000),
      propertyId: asTrimmedString(raw.propertyId, 40),
      source: asTrimmedString(raw.source, 40) ?? "website",
    },
  };
}
