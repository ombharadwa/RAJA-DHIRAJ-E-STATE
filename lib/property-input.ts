import { PropertyCategory, PropertyStatus } from "@/lib/generated/prisma/enums";
import { slugify } from "@/lib/format";

export type PropertyInput = {
  slug: string;
  title: string;
  category: PropertyCategory;
  status: PropertyStatus;
  region: string;
  district: string | null;
  location: string | null;
  village: string | null;
  surveyNo: string | null;
  fpNo: string | null;
  zone: string | null;
  roadWidth: string | null;
  tpScheme: string | null;
  areaValue: number | null;
  areaUnit: string | null;
  priceInr: number | null;
  priceLabel: string | null;
  summary: string;
  description: string | null;
  highlights: string[];
  featured: boolean;
  publishedAt: Date | null;
};

const categoryValues = new Set<string>(Object.values(PropertyCategory));
const statusValues = new Set<string>(Object.values(PropertyStatus));

function text(value: unknown, maxLength: number) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLength) : null;
}

function number(value: unknown) {
  if (value === null || value === undefined || value === "") return null;
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export function parsePropertyInput(
  body: unknown,
): { ok: true; data: PropertyInput } | { ok: false; error: string } {
  if (typeof body !== "object" || body === null) {
    return { ok: false, error: "Invalid request body." };
  }

  const raw = body as Record<string, unknown>;

  const title = text(raw.title, 160);
  if (!title || title.length < 4) {
    return { ok: false, error: "Title must be at least 4 characters." };
  }

  const category = text(raw.category, 32);
  if (!category || !categoryValues.has(category)) {
    return { ok: false, error: "Choose a valid category." };
  }

  const status = text(raw.status, 32) ?? "DRAFT";
  if (!statusValues.has(status)) {
    return { ok: false, error: "Choose a valid status." };
  }

  const region = text(raw.region, 120);
  if (!region) {
    return { ok: false, error: "Region is required." };
  }

  const summary = text(raw.summary, 400);
  if (!summary || summary.length < 10) {
    return { ok: false, error: "Summary must be at least 10 characters." };
  }

  const slug = slugify(text(raw.slug, 160) ?? title);
  if (!slug) {
    return { ok: false, error: "Could not derive a URL slug from the title." };
  }

  const highlights = Array.isArray(raw.highlights)
    ? raw.highlights
        .map((item) => text(item, 120))
        .filter((item): item is string => Boolean(item))
        .slice(0, 12)
    : [];

  const priceInr = number(raw.priceInr);
  const publishedAt =
    status === "DRAFT" ? null : raw.publishedAt ? new Date(String(raw.publishedAt)) : new Date();
  const validPublishedAt =
    publishedAt && !Number.isNaN(publishedAt.getTime()) ? publishedAt : new Date();

  return {
    ok: true,
    data: {
      slug,
      title,
      category: category as PropertyCategory,
      status: status as PropertyStatus,
      region,
      district: text(raw.district, 120),
      location: text(raw.location, 200),
      village: text(raw.village, 120),
      surveyNo: text(raw.surveyNo, 60),
      fpNo: text(raw.fpNo, 60),
      zone: text(raw.zone, 80),
      roadWidth: text(raw.roadWidth, 80),
      tpScheme: text(raw.tpScheme, 80),
      areaValue: number(raw.areaValue),
      areaUnit: text(raw.areaUnit, 24) ?? "sq.yd",
      priceInr: priceInr === null ? null : Math.round(priceInr),
      priceLabel: text(raw.priceLabel, 80),
      summary,
      description: text(raw.description, 4000),
      highlights,
      featured: raw.featured === true || raw.featured === "true",
      publishedAt: validPublishedAt,
    },
  };
}
